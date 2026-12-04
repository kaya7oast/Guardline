/* Guardline shared logic: answer matching, the daily pick and rarity tiers.
   Used by the page (loaded as a plain <script>) and by the check-answer Edge Function
   (imported for its side effect), so both always agree. Sets globalThis.GLM. */
(function (g) {
  const ACTS = ['Set boundaries online', 'Think before you act', 'Report inappropriate content', 'Engage & support'];
  const STOP = new Set('a an the to your you my me i of for it its is are be being been someone them they their this that and or in on with at by from about just so very really can could would should will do does please if as was were has have had'.split(' '));
  const norm = s => String(s).toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const lev = (a, b) => { const m = a.length, n = b.length; let p = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; };
  // Patterns: ";" alternatives, "+" groups that must all match, "|" words in a group.
  const compile = pat => String(pat).split(';').map(a => a.trim()).filter(Boolean)
    .map(a => a.split('+').map(gr => gr.split('|').map(norm).filter(Boolean)).filter(gr => gr.length));
  const wordHit = (w, toks, full) => w.includes(' ')
    ? (' ' + full + ' ').includes(' ' + w + ' ')
    : toks.some(t => t === w || (w.length >= 3 && t.startsWith(w)) || (w.length >= 5 && t.length >= w.length - 1 && lev(t.slice(0, w.length), w) <= 1));
  // ans: [[label, seedPct, pattern], ...]. Returns the index of the best match, or -1.
  function match(ans, typed) {
    const full = norm(typed), toks = full.split(' ').filter(t => t && !STOP.has(t));
    let best = -1, bestScore = 0;
    ans.forEach((a, i) => {
      if (!a.m) a.m = compile(a[2]);
      let sc = 0;
      for (const alt of a.m) if (alt.every(gr => gr.some(w => wordHit(w, toks, full)))) sc = Math.max(sc, alt.length);
      if (sc > bestScore || (sc && sc === bestScore && a[1] > ans[best][1])) { best = i; bestScore = sc; }
    });
    return best;
  }
  const hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const shuffle = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Same daily set for everyone: shuffle the list with a seed from the date.
  const dayPick = (list, salt, day, n) => shuffle(list, rng(hash(salt + day))).slice(0, n);
  const TIER_PTS = [10, 25, 45, 65, 85, 100];
  const tierOf = pct => pct >= 25 ? 0 : pct >= 15 ? 1 : pct >= 8 ? 2 : pct >= 4 ? 3 : pct >= 1 ? 4 : 5;
  const W = 20; // the seed % counts as this many "virtual players" until real counts take over
  const pctOf = (seed, count, total) => (count + seed / 100 * W) / (total + W) * 100;
  g.GLM = { ACTS, STOP, norm, compile, match, hash, rng, shuffle, dayPick, TIER_PTS, tierOf, pctOf, W };
})(globalThis);
