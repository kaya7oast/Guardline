/* Guardline backend adapter.
   Demo mode (no config, or the backend can't be reached): loads traps.js and everything stays in localStorage.
   Backend mode (Supabase configured): signs in anonymously, loads live game content without answer lists,
   mirrors the local cache to the database, and streams helper messages live.
   app.js keeps working from the local cache either way; this file decides where the cache comes from and goes. */
(function () {
  const C = window.GL_CONFIG || {};
  const BE = window.BE = { on: false, sb: null, uid: null, q: Promise.resolve(), role: null };
  const load = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('Could not load ' + src)); document.head.append(s); });
  const raw = { get: (k, d) => { try { const v = localStorage.getItem('gl.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
                set: (k, v) => { try { localStorage.setItem('gl.' + k, JSON.stringify(v)); } catch (e) {} } };
  const pad = n => String(n).padStart(2, '0');
  const dayKey = (d = new Date()) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const dayNum = k => { const [y, m, d] = k.split('-').map(Number); return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2026, 11, 1)) / 864e5) + 1; };
  // Serialise writes so a case exists before its messages and evidence.
  const enqueue = f => (BE.q = BE.q.then(f).catch(e => console.warn('Guardline sync:', e && e.message)));
  const must = r => { if (r.error) throw r.error; return r.data; };
  // Same starting pattern as the builder: the whole phrase, or any key word. Editors refine it before it goes live.
  const patternOf = a => { const n = GLM.norm(a), w = n.split(' ').filter(x => x.length >= 3 && !GLM.STOP.has(x)); return n + (w.length ? '; ' + w.join('|') : ''); };

  async function connect() {
    await load('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2');
    const sb = BE.sb = window.supabase.createClient(C.supabaseUrl, C.supabaseAnonKey);
    let { data: { session } } = await sb.auth.getSession();
    if (!session) session = must(await sb.auth.signInAnonymously()).session;
    BE.uid = session.user.id;
    await sb.from('players').upsert({ id: BE.uid }, { onConflict: 'id', ignoreDuplicates: true });
    const [traps, flags, flaws] = await Promise.all([
      sb.from('traps').select('id, act, app, sender, ctx, q, tip, by_handle, real, kind').eq('status', 'live').order('id'),
      sb.from('flag_messages').select('id, level, app, sender, body, tip, by_handle, real, profile, act, kind').eq('status', 'live').order('id'),
      sb.from('flaw_puzzles').select('id, app, image_path, real_path, width, height, real_height, flags, tip, by_handle, act, kind, alt').eq('status', 'live').order('id')]);
    if (!must(traps).length) throw new Error('No live traps in the database yet');
    // No answer lists here: the check-answer function returns them at the reveal.
    window.TRAPS = traps.data.map(t => ({ id: t.id, act: t.act, app: t.app, from: t.sender, ctx: t.ctx, q: t.q, tip: t.tip, by: t.by_handle || '', real: t.real, kind: t.kind || 'other', srv: true }));
    if ((flags.data || []).length) window.FLAGLE = flags.data.map(m => ({ id: m.id, level: m.level, app: m.app, from: m.sender, text: m.body, tip: m.tip, by: m.by_handle || '', real: m.real, profile: m.profile || '', act: m.act ?? 1, kind: m.kind || 'other' }));
    const img = path => /^(https?:|img\/)/.test(path) ? path : sb.storage.from('live').getPublicUrl(path).data.publicUrl;
    if ((flaws.data || []).length) window.PAIRS = flaws.data.filter(f => f.real_path).map(f => ({ id: f.id, app: f.app, act: f.act ?? 1, kind: f.kind || 'other', alt: f.alt || 'A mock-up',
      fake: img(f.image_path), real: img(f.real_path), width: f.width, height: f.height, realHeight: f.real_height || f.height, flags: f.flags, tip: f.tip, by: f.by_handle || '' }));
    await pull();
    BE.on = true;
  }

  // Database -> local cache, so the page shows your plays, ratings and cases on any device you sign in on.
  async function pull() {
    const sb = BE.sb;
    const [me, plays, ratings, cases] = await Promise.all([
      sb.from('players').select('age_band, privacy_ok_at').eq('id', BE.uid).maybeSingle(),
      sb.from('plays').select('game, day, picks, score'),
      sb.from('ratings').select('item_id, rating'),
      sb.from('cases').select('*').eq('player_id', BE.uid).order('created_at', { ascending: false }).limit(30)]);
    if (me.data && me.data.age_band) raw.set('profile', { age: me.data.age_band, privacyAt: me.data.privacy_ok_at });
    const games = { reportle: 'days', flagle: 'fdays', flaws: 'xdays', boss: 'bdays' }, cache = { days: {}, fdays: {}, xdays: {}, bdays: {} };
    for (const p of plays.data || []) cache[games[p.game]][p.day] = p.game === 'reportle'
      ? { n: dayNum(p.day), score: p.score, max: 700, picks: p.picks }
      : { n: dayNum(p.day), res: p.picks, done: true };
    for (const k in cache) raw.set(k, Object.assign(raw.get(k, {}), cache[k]));
    raw.set('rated', Object.fromEntries((ratings.data || []).map(r => [r.item_id, r.rating])));
    const guide = await sb.from('field_guide').select('entry_key, entry');
    raw.set('guide', Object.assign(raw.get('guide', {}), Object.fromEntries((guide.data || []).map(g => [g.entry_key, g.entry]))));
    const ids = (cases.data || []).map(c => c.id);
    const msgs = ids.length ? (await sb.from('case_messages').select('case_id, sender_role, body').in('case_id', ids).order('id')).data || [] : [];
    raw.set('cases', (cases.data || []).map(c => toLocal(c, msgs.filter(m => m.case_id === c.id))));
  }
  const W = { user: 'me', helper: 'hp', counsellor: 'hp', system: 'sys' };
  function toLocal(c, msgs) {
    const d = new Date(c.created_at);
    return { id: c.id, src: c.src, reported: c.reported, type: c.type, cat: c.category, plat: c.platform || '', link: c.link || '', desc: c.description || '',
      anon: c.anon, friend: c.for_friend, fconsent: c.friend_consent, use: c.reuse_ok, auth: c.authorisation ? { ok: true, at: c.authorised_at } : null,
      at: d.getDate() + ' ' + d.toLocaleString('en-SG', { month: 'short' }), created: +d, step: c.step, ok: c.outcome ? c.outcome === 'removed' : undefined,
      checkin: c.checkin || undefined, counsellor: c.counsellor_requested, human: c.assigned_to ? 'vol' : undefined, srv: true,
      clock: c.clock_started_at ? +new Date(c.clock_started_at) : undefined, crisis: c.crisis, closed: c.status === 'closed',
      chat: msgs.map(m => ({ w: W[m.sender_role] || 'sys', t: m.body })) };
  }

  // Local cache -> database. Called by app.js whenever it saves one of these keys.
  BE.sync = (key, val) => {
    if (!BE.on) return;
    const sb = BE.sb, day = dayKey();
    if (key === 'days' && val[day]) enqueue(() => sb.from('plays').upsert({ player_id: BE.uid, game: 'reportle', day, picks: val[day].picks, score: val[day].score }));
    const g = { fdays: 'flagle', xdays: 'flaws', bdays: 'boss' }[key];
    if (g && val[day]) enqueue(() => sb.from('plays').upsert({ player_id: BE.uid, game: g, day, picks: val[day].res, score: Math.min(700, val[day].res.reduce((s, r) => s + r.f, 0)) }));
    if (key === 'rated') enqueue(async () => { for (const [item_id, rating] of Object.entries(val)) await sb.from('ratings').upsert({ player_id: BE.uid, item_id, rating }, { ignoreDuplicates: true }); });
    if (key === 'sugg' && val.length) { const s = val[val.length - 1]; enqueue(() => sb.from('suggestions').insert({ trap_id: s.trap, body: String(s.text).slice(0, 80) })); }
    if (key === 'cases') enqueue(() => syncCases(val));
    if (key === 'guide') enqueue(() => sb.from('field_guide').upsert(Object.entries(val).map(([entry_key, entry]) => ({ player_id: BE.uid, entry_key, entry })), { ignoreDuplicates: true }));
  };
  const synced = new Set();
  async function syncCases(list) {
    const sb = BE.sb; let dirty = false;
    for (const c of list) {
      if (!c.srv) {
        must(await sb.from('cases').insert({ id: c.id, src: c.src, type: c.type, category: c.cat || null, platform: c.plat || null, link: c.link || null,
          description: c.desc || null, anon: !!c.anon, for_friend: !!c.friend, friend_consent: !!c.fconsent, reuse_ok: !!c.use, reported: c.reported !== false,
          authorisation: !!(c.auth && c.auth.ok), authorised_at: c.auth ? c.auth.at : null, crisis: !!c.crisis }));
        c.srv = true; dirty = true; synced.add(c.id);
      } else {
        const sig = JSON.stringify([c.reported, c.auth, c.checkin, c.counsellor, c.use, c.fconsent]);
        if (c._sig !== sig) {
          must(await sb.from('cases').update({ reported: c.reported !== false, authorisation: !!(c.auth && c.auth.ok), authorised_at: c.auth ? c.auth.at : null,
            checkin: c.checkin || null, counsellor_requested: !!c.counsellor, reuse_ok: !!c.use, friend_consent: !!c.fconsent }).eq('id', c.id));
          c._sig = sig; dirty = true;
        }
      }
      for (const m of c.chat || []) if (m.pend) { must(await sb.from('case_messages').insert({ case_id: c.id, sender_role: 'user', body: String(m.t).slice(0, 2000) })); delete m.pend; dirty = true; }
      if (c.files && c.files.length) { await uploadEvidence(c.id, c.files); delete c.files; dirty = true; }
    }
    if (dirty) { const cur = raw.get('cases', []); raw.set('cases', cur.map(x => list.find(y => y.id === x.id) || x)); }
  }

  // Evidence: re-encoding through a canvas drops EXIF (camera and location data). Files go to a private bucket.
  BE.pendingFiles = {};
  async function uploadEvidence(caseId, keys) {
    for (const k of keys) {
      const file = BE.pendingFiles[k]; delete BE.pendingFiles[k]; if (!file) continue;
      const blob = await stripExif(file);
      const path = BE.uid + '/' + caseId + '/' + crypto.randomUUID() + '.jpg';
      must(await BE.sb.storage.from('evidence').upload(path, blob, { contentType: 'image/jpeg', upsert: false }));
      must(await BE.sb.from('evidence').insert({ case_id: caseId, storage_path: path }));
    }
  }
  async function stripExif(file) {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
    const cv = document.createElement('canvas'); cv.width = Math.round(bmp.width * scale); cv.height = Math.round(bmp.height * scale);
    cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
    return await new Promise(ok => cv.toBlob(ok, 'image/jpeg', 0.85));
  }
  BE.evidenceLinks = async caseId => {
    const rows = must(await BE.sb.from('evidence').select('storage_path').eq('case_id', caseId));
    const out = [];
    for (const r of rows) { const s = await BE.sb.storage.from('evidence').createSignedUrl(r.storage_path, 300); if (s.data) out.push(s.data.signedUrl); }
    return out;
  };

  BE.saveProfile = p => enqueue(() => BE.sb.from('players').update({ age_band: p.age, privacy_ok_at: p.privacyAt }).eq('id', BE.uid));

  // Live chat: helper and system messages arrive as they're written.
  const subs = {};
  BE.watchCase = (caseId, onMsg) => {
    if (!BE.on || subs[caseId]) return;
    subs[caseId] = BE.sb.channel('case-' + caseId)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'case_messages', filter: 'case_id=eq.' + caseId },
        ({ new: m }) => { if (m.sender_role !== 'user' || BE.role) onMsg({ w: W[m.sender_role] || 'sys', t: m.body, role: m.sender_role }); })
      .subscribe();
  };
  BE.unwatch = caseId => { if (subs[caseId]) { BE.sb.removeChannel(subs[caseId]); delete subs[caseId]; } };

  // Reportle on the server: start the clock, check an answer, or time out.
  BE.trap = (action, trap, typed, practice) => BE.sb.functions.invoke('check-answer', { body: { action, trap_id: trap.id, typed, day: dayKey(), practice: !!practice } })
    .then(r => { if (r.error) throw r.error; return r.data; });

  // Review queue items from other writers (text only: answer lists stay on the server).
  // Your test batch, picked by the server (a different mix for every player). Text only: answer lists stay on the server.
  BE.reviewItems = async () => (must(await BE.sb.rpc('review_batch', { p_n: 3 })) || []).map(x => ({
    id: x.id, game: x.game, by: x.payload.by, d: x.game === 'reportle' ? { ...x.payload, answers: [] } : x.payload }));
  BE.adminRatings = async () => Object.fromEntries((must(await BE.sb.rpc('admin_rating_totals')) || []).map(r => [r.item_id, [Number(r.clear), Number(r.real), Number(r.work)]]));
  BE.ratingCounts = async id => { const r = await BE.sb.rpc('rating_counts', { item: id }); const c = (r.data || [])[0]; return c ? [c.clear, c.real, c.work].map(Number) : null; };

  // Co-created items go into review. Reportle answers go to their own table, hidden from players.
  BE.submit = (game, item) => enqueue(async () => {
    const sb = BE.sb, d = item.d, by = item.by === 'anonymous' ? null : item.by;
    if (game === 'reportle') {
      must(await sb.from('traps').insert({ id: item.id, act: d.act, app: d.app, ctx: d.ctx, q: d.q, tip: d.tip, by_handle: by, event_id: item.event || null }));
      must(await sb.from('trap_answers').insert(d.answers.map((label, idx) => ({ trap_id: item.id, idx, label, seed_pct: [30, 20, 14, 10, 8, 6, 4, 3, 2, 1][idx] || 1, pattern: patternOf(label) }))));
    } else if (game === 'flagle') {
      must(await sb.from('flag_messages').insert({ id: item.id, level: d.level, app: d.app, sender: d.from, body: d.text, tip: d.tip, by_handle: by, event_id: item.event || null }));
    } else if (game === 'flaws') {
      const up = async (dataUrl, name) => { const blob = await (await fetch(dataUrl)).blob(); const path = BE.uid + '/' + item.id + '-' + name + '.' + (blob.type.split('/')[1] || 'png');
        must(await sb.storage.from('submissions').upload(path, blob, { contentType: blob.type })); return path; };
      const fake = await up(d.fake, 'fake'), real = await up(d.real, 'real');
      must(await sb.from('flaw_puzzles').insert({ id: item.id, app: d.app, image_path: fake, real_path: real, width: d.width, height: d.height, real_height: d.realHeight,
        flags: d.flags, tip: d.tip, by_handle: by, act: d.act, kind: d.kind, alt: d.alt, event_id: item.event || null }));
    }
  });

  // Events
  BE.joinEvent = async (code, cls) => { const r = must(await BE.sb.rpc('join_event', { code, p_class: cls || null })); return r[0]; };
  BE.myEvents = async () => {
    const m = must(await BE.sb.from('event_members').select('event_id, class_name, school_id'));
    if (!m.length) return [];
    const ev = must(await BE.sb.from('events').select('*').in('id', m.map(x => x.event_id)));
    return ev.map(e => ({ ...e, member: m.find(x => x.event_id === e.id) }));
  };
  BE.leaderboard = async id => must(await BE.sb.rpc('event_leaderboard', { eid: id }));
  BE.sendEntry = (eventId, caseId, fingerprint) => BE.sb.from('event_entries').insert({ event_id: eventId, case_id: caseId, fingerprint }).then(must);

  // ============ staff (helpers, counsellors, admins) ============
  BE.staffSignIn = async (email, password) => { must(await BE.sb.auth.signInWithPassword({ email, password })); return BE.staffMfaState(); };
  // Staff must use a second factor. Returns 'ok', 'need-code' or 'need-enrol'.
  BE.staffMfaState = async () => {
    const a = must(await BE.sb.auth.mfa.getAuthenticatorAssuranceLevel());
    if (a.currentLevel === 'aal2') { BE.role = must(await BE.sb.rpc('staff_role')); return BE.role ? 'ok' : 'not-staff'; }
    const f = must(await BE.sb.auth.mfa.listFactors());
    return (f.totp || []).some(x => x.status === 'verified') ? 'need-code' : 'need-enrol';
  };
  BE.mfaEnrol = async () => { const r = must(await BE.sb.auth.mfa.enroll({ factorType: 'totp' })); BE._factor = r.id; return r.totp.qr_code; };
  BE.mfaVerify = async code => {
    const f = must(await BE.sb.auth.mfa.listFactors());
    const id = BE._factor || ((f.totp || []).find(x => x.status === 'verified') || {}).id;
    must(await BE.sb.auth.mfa.challengeAndVerify({ factorId: id, code }));
    return BE.staffMfaState();
  };
  BE.staffSignOut = async () => { await BE.sb.auth.signOut(); BE.role = null; location.reload(); };
  BE.queue = async () => must(await BE.sb.rpc('helper_queue'));
  BE.take = async id => must(await BE.sb.rpc('take_case', { cid: id }));
  BE.caseFor = async id => {
    const c = must(await BE.sb.from('cases').select('*').eq('id', id).maybeSingle());
    const m = must(await BE.sb.from('case_messages').select('sender_role, body').eq('case_id', id).order('id'));
    return c ? toLocal(c, m) : null;
  };
  BE.staffSend = async (id, text) => must(await BE.sb.from('case_messages').insert({ case_id: id, sender_role: BE.role === 'counsellor' ? 'counsellor' : 'helper', body: text }));
  BE.staffUpdate = async (id, patch) => must(await BE.sb.rpc('staff_update_case', { cid: id, patch }));
  BE.adminStats = async () => (must(await BE.sb.rpc('admin_stats')) || [])[0];
  BE.adminReview = async () => {
    const [t, f, x] = await Promise.all(['traps', 'flag_messages', 'flaw_puzzles'].map(tb => BE.sb.from(tb).select('*').eq('status', 'review').limit(50)));
    return [...(t.data || []).map(r => ({ table: 'traps', r })), ...(f.data || []).map(r => ({ table: 'flag_messages', r })), ...(x.data || []).map(r => ({ table: 'flaw_puzzles', r }))];
  };
  BE.adminAnswers = async id => must(await BE.sb.from('trap_answers').select('label').eq('trap_id', id).order('idx')).map(a => a.label);
  BE.adminSetStatus = async (table, id, patch) => {
    if (table === 'flaw_puzzles' && patch.status === 'live') {
      // Publish the reviewed mock-up to the public bucket.
      const row = must(await BE.sb.from(table).select('image_path, real_path').eq('id', id).single());
      for (const [col, name] of [['image_path', 'fake'], ['real_path', 'real']]) {
        const file = must(await BE.sb.storage.from('submissions').download(row[col]));
        const path = 'pairs/' + id + '-' + name + '.' + (file.type.split('/')[1] || 'png');
        must(await BE.sb.storage.from('live').upload(path, file, { contentType: file.type, upsert: true }));
        patch[col] = path;
      }
    }
    must(await BE.sb.from(table).update(patch).eq('id', id));
  };
  BE.adminCases = async () => must(await BE.sb.from('cases').select('id, category, type, status, crisis, assigned_to, counsellor_requested, created_at').neq('status', 'closed').order('created_at').limit(100));
  BE.adminStaff = async () => must(await BE.sb.from('staff').select('user_id, role, display_name'));
  BE.adminEvents = async () => {
    const ev = must(await BE.sb.from('events').select('*').order('starts_on', { ascending: false }));
    const sc = must(await BE.sb.from('event_schools').select('*'));
    return ev.map(e => ({ ...e, schools: sc.filter(s => s.event_id === e.id) }));
  };
  BE.adminCreateEvent = async (e, schools) => {
    const row = must(await BE.sb.from('events').insert(e).select().single());
    if (schools.length) must(await BE.sb.from('event_schools').insert(schools.map(name => ({ event_id: row.id, name }))));
  };
  BE.adminEntries = async eid => must(await BE.sb.from('event_entries').select('*').eq('event_id', eid).order('created_at'));
  BE.adminSetEntry = async (id, patch) => must(await BE.sb.from('event_entries').update(patch).eq('id', id));

  // ============ boot ============
  BE.ready = (async () => {
    if (C.supabaseUrl && C.supabaseAnonKey) {
      try { await connect(); }
      catch (e) { console.warn('Guardline: backend unavailable, running in demo mode.', e && e.message); BE.on = false; BE.failed = true; }
    }
    if (!BE.on) await load('traps.js');
    await load('app.js');
  })();
})();
