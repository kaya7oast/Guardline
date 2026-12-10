# Guardline

**A youth online-safety site for ages 13–24 in Singapore, built for PROID (IMDA's youth online-safety brief).**

Credits: Aden, Donovan, Eden, Teng Reng, Yao Xiang

Guardline does three things:

1. **Daily games** that train you to spot scams, grooming and privacy risks, a few minutes a day.
2. **Reporting you can track**, with someone who knows where each kind of harm should go.
3. **A person to talk to**, with crisis lines shown first whenever they're needed.

The games bring people back every day. Reporting and help are there when something actually happens.

> **Try it:** open `index.html` in a browser, or turn on GitHub Pages (Settings → Pages → `main` branch, root folder) and visit `https://kaya7oast.github.io/Guardline/`. It runs in **demo mode** with no setup: everything is saved in your own browser.

Reportle began as a concept and first prototype by our teammate (name goes in `index.html`, `#credit-name`).

---

## Contents

1. [The problem](#1-the-problem)
2. [Our answer, in one picture](#2-our-answer-in-one-picture)
3. [Tour of the site, and why each part works the way it does](#3-tour-of-the-site-and-why-each-part-works-the-way-it-does)
4. [Rules we hold ourselves to](#4-rules-we-hold-ourselves-to)
5. [How it's built](#5-how-its-built)
6. [What's next, and how we plan to get there](#6-whats-next-and-how-we-plan-to-get-there)
7. [Questions a judge might ask](#7-questions-a-judge-might-ask)
8. [For developers: setup and adding content](#8-for-developers-setup-and-adding-content)
9. [Sources](#9-sources)

---

## 1. The problem

Young people meet harmful content and scams all the time, but most never report or tell an adult. Those who do report are often let down.

| What the research says | Source |
|---|---|
| Most major platforms acted on **about half or less** of reported content that broke their own rules, usually after **5+ days** | IMDA Online Safety Assessment, Feb 2025 |
| Instagram acted on **2%** of reports in that test, averaging 7 days | Singapore Law Watch on the IMDA audit |
| **61%** of people who met harmful content did nothing. About **8 in 10** who reported to big platforms had problems (not removed, no update, reposted) | MDDI Online Safety Poll 2024 |
| **26–37%** of non-reporters thought reporting wouldn't make a difference | MDDI, same poll |
| Of 13–18-year-olds bullied in online games, **48% did nothing** and only **8% told a parent** | MCI survey, Feb 2024 |
| **57%** didn't know where to get help | Sunlight Alliance survey, cited by IPS, Nov 2025 |
| The new Online Safety Commission got **500+ reports** in its first two months; about **17%** involved under-18s | Mothership, Sep 2026 |

So the gaps are: people **don't know where to go**, **don't believe reporting works**, and **don't tell adults**. Every part of Guardline aims at one of those three.

## 2. Our answer, in one picture

```
 Daily games ──► habit + know-how ──► spot it early
     ▲                                     │
     │                                     ▼
 Your report becomes      Report & track ◄──► Talk to a helper
 tomorrow's puzzle  ◄──── (we route it, track      (trained volunteer,
 (with permission)         it, escalate it)         counsellor if needed)
```

Games are the hook and the "booster". Reporting and help are the safety net. Confirmed scams, with permission, become new game content for other players.

---

## 3. Tour of the site, and why each part works the way it does

### Navigation

**Play · Make tomorrow's · Report & track · My progress · Get help** (in red).

- **Why Get help is red and last:** it has to be findable in a hurry without looking like part of the game.
- **Footer links:** the helper console, the admin panel and the light/dark and animation switches.

### 3.1 Play: a hub of daily "-le" games

"-le" has become a general label for a daily web game (like Wordle, Costcodle). Guardline is a **family of them**: one new puzzle for everyone at midnight, the same for every player, one go each. The four daily games sit in a row on the Play page, with the weekly boss level as a wide card underneath.

**Why daily games at all?**
- One-off safety games fade fast. In a 2025 study of 11,759 people, a game's effect was gone after about **9 days**, but short repeated "boosters" kept it alive.
- A daily game *is* a booster. We present it as a habit, and we plan to measure actions (help requests, reports, ScamShield clicks) as well as scores.

**Today's set:** after each game, a button takes you on to the next one, so you can play Reportle → Flagle → Real or fake? back to back. At the end you get **one share card** with a row per game. It's built for sharing in class group chats, the way Wordle spread.

#### Reportle (the original idea)
- **How it plays:** 7 online "traps" a day, 25 seconds each. You type one answer: a red flag, a safe move or a kind reply.
- **Scoring:** any correct answer counts, but **rarer correct answers score more** (Krillion-style), from **password123** (25%+ of players gave it) through Fluffy2009, Tr0ub4dor!, Passphrase pro and Hacker’s nightmare to **2FA Legend** (under 1%). The tier names follow the password theme: the rarer your answer, the stronger the password it sounds like.
- **The password:** each answer adds a chunk to a password that gets stronger as you go, ending with a just-for-fun "time to crack".
- **Why rarity:** it rewards thinking past the obvious answer ("block them") to the less obvious ones ("check the account's age", "warn your younger cousin").
- **Why a password:** it's a metaphor everyone already understands. Stronger means harder to break.
- **Answers:** these are matched with spelling slips allowed. With the backend, the **answer lists stay on the server** so they can't be read from the page, and an optional AI check accepts sensible answers that aren't on the list yet.

#### Flagle (the calm one)
- **Written like real scams:** polite, polished and believable, with real-looking reference numbers and processes, because that's how genuine scams look. Each of the 15 messages is based on a tactic from SPF or ScamShield advisories: parcel texts that ask you to "Reply Y" to turn links on, task-scam jobs that pay you S$10 first, copycat creator giveaways, fake mods with login QR codes, fake buyers, bank alerts that give you a number to call, seafood-ad malware apps, WhatsApp code theft, fake officers, ticket resale and money mules.
- **How it plays:** 3 chat messages a day (easy, medium, hard) arrive bubble by bubble, like a real chat. Tap the phrases that are red flags, including in the sender's profile line ("Account created 2 days ago"). Three lives per message, no timer.
- **Decoys:** each message has harmless bits that *look* alarming ("Reply STOP to opt out"). Tapping one costs a life and tells you why it's fine.
- **Why no timer:** it sits next to Reportle's fast game as the careful-reading one.
- **Why decoys:** without them, the best strategy is to tap everything. With them, you have to actually judge.
- **The side panel:** it builds up the reasons as you find them, so the lesson forms during play.

#### Real or fake? (a different skill)
- **How it plays:** two versions of the same screen sit side by side: a text from a courier, a bank email, a login page, a listing, a DM, a job post. Step 1 is picking the fake. Step 2 is circling the differences that give it away.
- **Why comparison:** in real life you often *can* compare: your bank's real emails, the real courier's texts. It trains noticing differences instead of treating everything as suspicious.
- **The fake is polished too:** same names, amounts and reference numbers as the genuine one. Only a few details give it away: an iMessage from an email address instead of the courier's sender name, a bank's name at the *start* of a longer address, a copycat handle with one extra underscore, a hotline number in the message, "no fees" job ads that move you to Telegram. All brands are made up ("SGBank (example)").

#### Boss level (weekly, open to everyone from day one)
- **What it is:** a **realistic mock-up of a scam that has been reported in Singapore**, rebuilt with made-up brands from the tactics in Singapore Police Force advisories. It looks and feels like the real thing, inside a phone or browser frame. One level a week, the same for everyone, and it resets every Monday.
- **The five levels so far:**

  | Level | What you click through | Based on |
  |---|---|---|
  | ShopNova 12.12 sale | A copycat of a big online store (header, vouchers, flash deals, product page with seller card and ratings, card checkout, a bank OTP pop-up). The giveaways are small: a look-alike domain, a 16-day-old "official store", same-day reviews, a Hong Kong payment processor in the small print, and an OTP message for USD 1,249 instead of S$34.90 | SPF advisory on phishing via fake ads (Sep 2024) |
  | The keen buyer | A marketplace chat with a "buyer" who has "already paid", a fake payment email, a fake bank page, and an OTP message that actually says *add payee and send S$1,980* | SPF advisory on fake buyers on online marketplaces (Feb 2025) |
  | The officer on the call | A chat-app video call from "the bank", handed over to a fake police inspector with a warrant, a "safety account", secrecy, an .apk link, then a banking-app transfer screen | SPF advisory on government official impersonation via WhatsApp calls (Aug 2025) |
  | The anniversary giveaway | A copycat café page's giveaway post with planted "I got mine!" comments, a 9-day-old page, a "delivery fee" DM and a claim page with a hidden subscription | SPF advisory on lucky draw scams (Jul 2026) |
  | The "leaked" interview | A cloned news site with a deepfake minister video pushing an "AI trading platform", then a sign-up and deposit page with an "account manager" | SPF advisory on investment scams using fake ads with office holders (Apr 2025) |

- **How it plays:** use it like the real thing. Buttons and links move you on; tap anything that gives it away (the address, a name, a number, a sentence). Tapping something normal costs a life. When you've checked a page, the **Next** button beside it takes you to the next step of the scam; on the last page it becomes **Finish and see my results**.
- **Safety rules:** a note beside the frame says it's a training simulation, and nothing typed is ever sent or saved. (We took the banner out of the frame itself so the mock-up looks like the real screen.) Typing a password, PIN, card number or OTP **ends the level immediately** with "This is where your … would have been stolen."
- **Hosting:** the mock-ups are never hosted as their own pages, use fictional brands and people only, and each level links to the advisory it's based on.
- **Demo mode:** the other levels can be played as practice (not counted), handy for presentations.

#### Stat guess
- **How it plays:** 5 real Singapore numbers a day on scams and online harm. Slide to guess each one, then see the real figure, a one-line comment and the source. Within 3% of the scale is a Bullseye (100 points), within 10% Close (60), within 25% Warm (30). The share card is a row of 🎯🟩🟨⬜.
- **Why:** some of the numbers are hard to believe (S$913.1 million lost to scams in 2025; the median victim was 43, not a grandparent; most platforms took 5 days or more to act on reports). A guess that's way off sticks better than a number you were simply told.
- **No player-made content:** every figure comes from SPF, MDDI, MHA or news reports on their data, so Stat guess isn't in Make tomorrow's.
- **The figures** (20 so far) are in `stats.js`, each with its source link. We only use numbers a source states outright. On some, the slider's top or bottom sits close to the real answer, so a "safe" middle guess lands far from it (S$1.1 billion lost in 2024 on a scale that stops at S$1.2 billion; Instagram acting on 2% of reports).

### 3.2 Make tomorrow's: players write the puzzles

Players write Reportle traps, Flagle messages and Real or fake? pairs, and can **playtest** their item in the real game before submitting.

**Why co-creation:** young people know the latest scams in their own apps better than we do. Writing a convincing trap is also deeper learning than playing one.

**How an item goes live (the review pipeline):**
1. **Safety check.** The builder flags phone numbers, NRIC-like numbers, emails, @handles and real links as you type, and won't submit until they're fixed.
2. **Player testing.** Each player gets their own small batch of 3 items, a different mix for everyone, so no item is shown to every player. You must test an item before you can rate it ("Clear", "Realistic", "Needs work"), and the counts stay hidden until you've rated, so no bandwagoning.
3. **Fact-check.** An editor checks it against official advice (ScamShield, police advisories, the Online Safety Commission, MinLaw).
4. **Scheduled for variety.** The scheduler mixes all four actions and different apps, oldest approved first, with at most one live item per writer per month.

**Why ratings are a gate, not a rank:** an item needs 10+ ratings with under 25% "Needs work", and that's all. The top-rated item isn't automatically picked, because popularity can be farmed and would reward clickbait over accuracy.

**"If I tested it, why play it again tomorrow?"** Only about 20 testers see each item. If an item you tested goes live, your answer doesn't change other players' rarity %, and it scores a flat "Tr0ub4dor!", so testers neither spoil nor game it.

**Guardian Awards** (on this page): **recognition only** (a certificate or a CCA record), for items that went live and for helping run events. No prizes, and game scores and reports never count. No helpline we found rewards reporting, and rewards for reports invite fake or mass reports.

### 3.3 Report & track

**The form comes first** (people arriving here usually need to act), then **"Why report with us?"** below it, with the statistics from section 1.

| Feature | What it does | Why |
|---|---|---|
| **Routing** | Says where each harm goes: platform, Online Safety Commission, police, or for scams ScamShield and your bank | 57% didn't know where to go |
| **Commission rules built in** | Intimate images, image-based child abuse and doxxing can go straight to the Commission. Harassment and stalking go to the platform first, then the Commission after 24 hours | These are the Commission's actual rules |
| **Written permission step** | "With your written permission, a helper can file for you", saved with a timestamp | The Commission only accepts reports from the victim, a parent or guardian (under 18), or someone with written authorisation |
| **Help a friend report** | Different wording, and your friend's agreement is required | Friends are the first people teens tell, but a friend can't file alone |
| **Evidence checklist and pack** | What to screenshot for each harm, then a tidy summary to copy into an official report. For intimate images it says **not** to screenshot the image itself | Evidence is what makes reports work |
| **Case timeline and clocks** | Each step is shown, with a "Platform has 24h, 14h left" clock, then an "Escalate" button | Answers "I never heard back" |
| **Bundled reports** | Reports about the same account are grouped | A stronger case |
| **Check-in** | "How are you doing?" when a case closes | The harm doesn't end when the post is removed |
| **No points for reporting** | Reports never earn anything and counts are never shown | Avoids spam and mass-reporting |

**Scams** aren't handled by the Commission. We help you report to ScamShield (app or 1799) and your bank. We don't claim to pass reports on ourselves, because we have no channel to them.

### 3.4 Get help

**Two tabs: "Talk to a helper" (default) and "Hotlines".**

**The helper flow:**
1. **What's going on?** Pick a topic chip ("Is this a scam?" first), describe it, choose "Keep me anonymous" (on by default) or "I'm asking for a friend".
2. **Crisis check first.** If the text mentions self-harm or danger, **999, Samaritans 1767 and mindline 1771** appear at the top immediately, before anything else. You can still continue to a helper.
3. **Privacy notice and age band**, shown before the first message. It covers what we keep, for how long, who sees it, when we have to tell someone, and that AI is used only for game answers. Under-13s are shown other places to get help instead of the chat.
4. **Queue, then chat**, with quick-guidance cards while you wait and honest opening hours.
5. **In the chat:** "Turn this into a report" (a chat and a report are the same case) and "Get a counsellor".

**Why it works this way:**
- **Trained adults, not students, staff the chat.** Students build and run the product. Real services use adults aged 18+, background-checked, with about 30 hours of training and a supervisor on every shift.
- **The demo helper is clearly labelled a bot.** A US peer-support app faced a backlash in 2023 when people found out AI had written replies without their knowing. Our bot never claims to be a person.
- **Saying up front when we have to share** builds trust. In SOS's text service, about half of users worried about this.
- **Age band, not date of birth:** we collect as little as possible. Under 13, the law (PDPA guidelines) needs a parent's consent, so we don't open a chat.

**Hotlines** (checked Dec 2026): Police 999, SHECARES 8001 01 4616 (Mon–Fri 9am–9pm), mindline 1771, Samaritans 1767, ScamShield 1799, the Online Safety Commission, the National Anti-Violence & Sexual Harassment Helpline 1800 777 0000, and TOUCHline 1800 377 2252.

> ⚠️ SHECARES's old web page (she.org.sg/shecares-scwo) now returns "page not found". We link to SCWO's online-harms page instead. One source says SHE took over SHECARES from SCWO on 1 Jan 2026. **Confirm the current name and website before presenting.**

### 3.5 My progress

| Section | What it shows | Why |
|---|---|---|
| **Streak and 30-day calendar** | Current and best streak (any game), and a dot per day coloured by the games played | One clear habit signal instead of four overlapping streaks |
| **Today** | A checklist of today's games and this week's boss | Quick to see what's left |
| **Skills** | Accuracy for each of IMDA Digital for Life's four actions, across **every** game | Measures learning, not rarity luck |
| **Your field guide** | Every red flag and takeaway you've uncovered, grouped by scam type, with where and when you saw it, plus "Review 5 random" | Memory drives how long the lesson lasts, so the guide is a personal booster |
| **Game cards** | One per game: a headline stat and the last 7 plays | Shows progress at a glance |
| **Badges** | Grouped into Play, Skill and Create, with progress on locked ones ("5/7 days") | Never based on report counts |

**The four actions** are IMDA's: set boundaries online, think before you act, report inappropriate content, engage & support. Every trap, flag and difference is tagged with one.

### 3.6 School events

- **Set-up:** an admin creates an event and gets a **join code per school**. Students join their school and, optionally, their class.
- **Game tournament:** scores count as a **school or class average**, not a total, so big schools don't win just by being big. Only daily games count, and groups under 3 people are hidden.
- **"Make the best trap" contest:** entries go through normal review, and reviewers, not player votes, pick the winners.
- **Scam Spotter Week** (optional): students send scams that **came to them**, with at most 5 each. A duplicate counts once (first reporter wins), and only reviewer-confirmed entries get points, weighted by evidence quality.
- **Why "Only report what came to you":** it's shown everywhere because we must never reward going looking for harmful content.

### 3.7 Helper console and Admin (footer links)

- **Helper console:** volunteers see the waiting chats, crisis words first. A helper **can't read a case until they take it**, so nobody browses chats. They get quick replies drawn from official advice and a safety script for crisis cases, and can hand over to a counsellor. Counsellors only see cases handed to them.
- **Admin:**
  - **Review queue:** oldest first, showing the rating gate.
  - **Cases:** assign helpers and record each step.
  - **Events:** create events and join codes, and review Scam Spotter entries.
- **Sign-in:** in the real service, staff use invite-only accounts with **two-step sign-in**, and every action is logged. In demo mode you pick a role, and sample cases and events are pre-loaded so you can show it.

---

## 4. Rules we hold ourselves to

- **Honest labels.** Sample data says "Sample" where it appears. The demo helper says it's a bot.
- **No pretend partnerships.** SHECARES, IMDA, the Online Safety Commission and ScamShield are services *we point to*. The Commission's community partners (SOS, SHE, TOUCH, Fei Yue, Singapore Children's Society) are our **proposed** partner pool, not partners.
- **Fictional brands only** in every game ("SGBank (example)", "ShopNova"). No real people's names, photos, numbers or links.
- **Collect as little as possible.** Anonymous by default, an age band not a date of birth, chats deleted 90 days after a case closes, screenshots 30 days after the outcome.
- **Accessible:** works from a 360px phone, touch targets 44px or larger, visible keyboard focus, light and dark mode, and an "Animations: off" switch that also follows your device's reduce-motion setting.

---

## 5. How it's built

**Plain HTML, CSS and JavaScript, with no build step.** Anyone on the team can open a file and edit it.

**Two modes:**
- **Demo mode** (default, used for GitHub Pages and presentations): `config.js` is empty and everything is saved in the browser.
- **Backend mode:** add a Supabase project to `config.js`.
  - **Accounts:** players sign in anonymously.
  - **Server-side checks:** answers are checked on the server.
  - **Storage and chat:** cases, chats, ratings and the field guide are stored, and helpers chat live.
  - **Fallback:** if the backend is down, it falls back to demo mode.

| File | What it is |
|---|---|
| `index.html` | Page structure and per-section styles |
| `styles.css` | Shared colours, type, controls, motion |
| `config.js` | Supabase URL and anon key. Empty = demo mode |
| `backend.js` | Loads content, signs in, syncs to Supabase, live chat, staff calls |
| `app.js` | Games, hub, co-creation, cases, help, helper console, events, admin, progress |
| `traps.js` | Reportle traps (demo mode only; in backend mode answers stay on the server) |
| `flags.js` | Flagle messages |
| `pairs.js`, `img/pairs/` | Real or fake? pairs. Generated by `scripts/make_pairs.py` |
| `boss.js` | Boss levels: realistic HTML mock-ups, one per week |
| `stats.js` | Stat guess figures, each with its source |
| `supabase/functions/_shared/match.js` | Answer matching, daily pick and tiers, shared by the page and the server |
| `supabase/migrations/` | Database tables, access rules, storage, staff and event functions |
| `supabase/functions/check-answer/` | Server-side Reportle checking and the optional AI check |
| `supabase/functions/retention/` | Deletes old chats and evidence on schedule |
| `scripts/seed.mjs` | Builds `supabase/seed.sql` from the content files |
| `research/` | Game-feel research and the research prompt we used |

**Why Supabase:** it gives us sign-in, a Postgres database, file storage and live chat in one place, with a **Singapore** region and a free tier that's enough to start.

---

## 6. What's next, and how we plan to get there

### Done in the prototype
Everything in section 3 works in demo mode. The backend is written (database, access rules, server functions) but **hasn't been run against a live Supabase project yet**.

### Next steps (in order)

| # | Step | Who / what it needs |
|---|---|---|
| 1 | **Fill in the gaps on the page:** teammate credit, confirm the SHECARES name and link, turn on GitHub Pages | Team, 1 hour |
| 2 | **Playtest with classmates** (10–20 people) and note what confuses them | Team |
| 3 | **Stand up the backend:** create the Supabase project, run the migrations and seed, deploy the two functions, add one test helper account | One developer, a few hours. Steps in section 8 |
| 4 | **Write more content:** aim for 30+ Reportle traps, 30+ Flagle messages, 12+ Real or fake? pairs and more boss levels, so the daily rotation doesn't repeat for a month | Whole team, using the builder |
| 5 | **Move the remaining checks to the server** (Flagle, Real or fake?, boss), so event scores can't be faked | Developer |
| 6 | **Measure learning, not just play:** a short before-and-after quiz with a small control group, plus counts of help requests, reports completed and ScamShield clicks | Team + teacher |
| 7 | **Approach a partner NGO** from the Commission's community partners (SOS, SHE, TOUCH, Fei Yue, Singapore Children's Society) to staff and supervise the helper chat | Team + teacher. Pitch: we bring the youth front door and the evidence packs; they bring trained staff and platform channels |
| 8 | **Before any real pilot:** a written safeguarding policy, a data protection impact assessment (DPIA), a named data protection officer at the partner, and a lawyer's check of when we must report (e.g. Criminal Procedure Code s 424) | Partner NGO |
| 9 | **School pilot** using the Events feature: one game tournament, then a "Make the best trap" contest | Partner school |
| 10 | **Longer term:** priority-reporting channels with platforms, only through the partner NGO, after building a track record of accurate reports | Partner NGO |

### Ideas parked for later
- A branching "chat with a scammer" sim and a 60-second "real or fake link?" round.
- More boss levels built from consented real reports (tactics only, never branding).
- More game animation and polish: see [`research/game-feel.md`](research/game-feel.md).

### Open questions for the team
- Who presents which part?
- Which partner NGO do we approach first, and through whom (teacher, school counsellor)?
- How long is the pilot, and what result would count as success?

---

## 7. Questions a judge might ask

| Question | Our answer |
|---|---|
| "Students chatting with distressed minors is unsafe." | Agreed. Students build and run the product; **trained adults under a partner NGO** staff the chat, with a supervisor on every shift and a written escalation policy. Crisis lines appear first, automatically. |
| "This duplicates ScamShield, SHECARES and the Commission." | We're the **youth front door and tracker**, not a new agency. 57% didn't know where to go. A UK service doing the same job got 86% of escalated cases in its remit removed in 2024. |
| "Why would platforms listen to you?" | At first we **help users report themselves**, track it and escalate to the Commission, which has legal deadlines. Priority channels come later, through an NGO that already has them. |
| "You'll hold sensitive data about minors." | Anonymous by default, an age band only, a private evidence store with short-lived links, location data stripped from images, fixed deletion dates, and a DPIA before any pilot. |
| "Rewards will be gamed." | Reports earn nothing, ever. Awards are recognition only, for reviewed content. Event scores are averages, and Scam Spotter has strict limits. |
| "Games don't change behaviour." | Partly true: games mostly build knowledge, and it fades. That's why ours is **daily** (repeated boosters), why the field guide exists, and why we'll measure actions, not scores. |
| "AI with vulnerable youth is risky." | AI only checks game answers. It never talks to someone in the helper chat, and the demo bot is labelled a bot. |
| "Who answers at 2am?" | Nobody pretends to. Opening hours are shown honestly, and outside them the 24-hour hotlines come first. |

---

## 8. For developers: setup and adding content

### Run locally
```
python -m http.server 8765
```
Then open `http://localhost:8765`. No install needed.

### Setting up the backend (Supabase)
1. Create a Supabase project in **Southeast Asia (Singapore), ap-southeast-1**. The free plan is enough to start; a school-wide pilot will likely need Pro ($25/month).
2. **Auth:** turn on *Anonymous sign-ins* and *MFA (TOTP)*. Staff are invited (Authentication → Users → Invite), not signed up.
3. **Database:** `supabase link`, then `supabase db push`. Run `node scripts/seed.mjs` and paste `supabase/seed.sql` into the SQL editor.
4. **Functions:** `supabase functions deploy check-answer` and `supabase functions deploy retention`, then `supabase secrets set`:
   - `CRON_SECRET`: a long random string.
   - `ALLOWED_ORIGIN`: the site's address, e.g. `https://kaya7oast.github.io`.
   - `ANTHROPIC_API_KEY` (optional): turns on the AI answer check. Defaults to Claude Opus 5.5 at low effort (change with `CLAUDE_MODEL`).
   - `CHAT_RETENTION_DAYS` / `EVIDENCE_RETENTION_DAYS` (optional): defaults 90 and 30.
5. **Schedule retention** (enable `pg_cron` and `pg_net` first):
   ```sql
   select cron.schedule('guardline-retention', '0 3 * * *', $$
     select net.http_post(url := 'https://<project-ref>.supabase.co/functions/v1/retention',
                          headers := jsonb_build_object('x-cron-secret', '<your CRON_SECRET>'))
   $$);
   ```
6. **Add staff:** `insert into public.staff (user_id, role, display_name) values ('<user id>', 'helper', 'Mei');` (roles: `helper`, `counsellor`, `admin`). They set up two-step sign-in at `#helpers`.
7. Put the project URL and **anon** key in `config.js`. Never put the service-role key in the page.

### How the data is protected
- **Row-level security** on every table. Players see only their own data. Helpers see a case only after taking it, with two-step sign-in. Admin actions go through role-checked functions and are logged in `audit_log`.
- **Reportle answers** live in a table players can't read. The server runs a 25-second clock per trap, allows 8 tries, and reveals the list only at the end. Practice never uses today's traps.
- **Evidence:** a private bucket, images only, 5 MB cap, 5-minute signed links, location data stripped before upload.
- **Escaping:** everything from people, the database or the AI is escaped, and queries never build SQL from user text.
- **Known limit:** Flagle, Real or fake? and boss flags are still sent to the page (next-steps item 5).

### How the review queue works (technical)
`review_batch()` hands each player 3 unrated items in an order unique to them (`md5(user id + item id)`), and stops handing out an item at 20 testers. The rating gate is 10+ ratings with under 25% "Needs work". `picks.tester` marks testers, so their plays don't count toward rarity and score a flat Tr0ub4dor!.

### Adding content
**Reportle trap** (`traps.js`, then re-run the seed):
```js
{ id:'unique-id', kind:'job', act:1, app:'Telegram', from:'@sender',
  ctx:'The message or situation', q:'Name a red flag', tip:'One-line takeaway',
  by:'@writer', real:true,   // optional credits
  ans:[ ['Label shown in reveal', 30, 'match patterns'], ... ] }
```
- `act`: 0 Set boundaries online · 1 Think before you act · 2 Report inappropriate content · 3 Engage & support.
- `kind`: job, phishing, marketplace, impersonation, grooming, privacy, bullying, harmful content.
- **Match patterns:** `;` separates alternatives, `+` means "all of these groups", `|` separates words. The number is a made-up starting % of players.

**Flagle message** (`flags.js`):
- **Bubbles:** a new line (`\n`) starts a new chat bubble.
- **Flags:** `{{phrase|reason}}` marks a flag (2–5 per message).
- **Decoys:** `[[phrase|why it's fine]]` marks a harmless decoy.
- **Profile:** `profile` is the line under the sender's name, and it can hold flags too.
- **Tags:** add `act` and `kind`.

**Real or fake? pair:** edit the spec in `scripts/make_pairs.py` and run it.
- Each element can have a `real` and a `fake` version, and flagged fake elements become the differences.
- It writes both pictures and `pairs.js` together, cropped, so the hotspots always match.

**Boss level** (`boss.js`): each level has a frame (`browser` or `phone`), pages of HTML, and a `flags` map. Mark a red flag in the HTML with `data-f="key"`, move between pages with `data-go="page"` (`PAY` ends the level), and mark sensitive inputs with `data-kind="password|pin|card|otp"`. Give each level a `source` (the advisory it's based on). Fictional brands and people only, every field fake. Pages are listed in the order the scam unfolds; the Next button follows that order.

**Stat guess figure** (`stats.js`): `{ id, q, a, min, max, step, pre, suf, wow, src:{text, url} }`. `a` is the real number; `min`/`max` set the slider. Only add figures the source states outright.

---

## 9. Sources

- IMDA, Online Safety Assessment Report (Feb 2025): https://imda.gov.sg/resources/press-releases-factsheets-and-speeches/press-releases/2025/online-safety-assessment-report
- Singapore Law Watch on the IMDA audit: https://singaporelawwatch.sg/Results/more-than-half-of-reports-of-harm-not-dealt-with-in-the-first-instance-imda-audit-of-social-media-firms
- MDDI Online Safety Poll 2024 (via Malay Mail): https://www.malaymail.com/news/singapore/2024/07/26/poll-more-singapore-online-users-encountered-harmful-content-in-2024-but-most-took-no-action/145014
- MDDI survey: https://www.mddi.gov.sg/newsroom/mddi-survey-two-thirds-respondents-encountered-harmful-online-content/
- MCI survey on bullying in online games (via Malay Mail, Feb 2024): https://www.malaymail.com/news/singapore/2024/02/13/survey-one-in-five-youths-in-singapore-experience-bullying-in-online-games-but-small-minority-tell-their-parents-about-it/117779
- IPS Working Paper 68, Online harms in Singapore (Nov 2025): https://lkyspp.nus.edu.sg/docs/default-source/ips/wp-68-online-harms-in-singapore.pdf
- MinLaw, the Online Safety Commission begins operations (Jun 2026): https://www.mlaw.gov.sg/the-online-safety-commission-begins-operations-on-29-june-2026/
- Mothership, 500+ reports to the Online Safety Commission in 2 months (Sep 2026): https://mothership.sg/2026/09/over-500-reports-online-safety-commission-2-months/
- Nature Communications, boosters and how long game effects last (Mar 2025): https://pmc.ncbi.nlm.nih.gov/articles/PMC11897321/
- PDPC, advisory guidelines on children's personal data (Mar 2024): https://www.pdpc.gov.sg/-/media/files/pdpc/pdf-files/advisory-guidelines/advisory-guidelines-on-the-pdpa-for-children's-personal-data-in-the-digital-environment_mar24.pdf
- SOS CareText research report (Feb 2025): https://www.sos.org.sg/wp-content/uploads/2025/02/Research-Report_Listen2Me.pdf
- SWGfL, Report Harmful Content annual report 2024: https://swgfl.org.uk/research/report-harmful-content-annual-report-2024/
- e-Enfance (France's 3018): https://e-enfance.org/wp-content/uploads/2026/07/Synthese-RDT-Anglais.pdf
- YouTube Priority Flagger program: https://support.google.com/youtube/answer/7554338
- IMDA Digital for Life, the four actions: https://www.digitalforlife.gov.sg/online-safety
- SPF Annual Scam and Cybercrime Brief 2025: https://www.police.gov.sg/-/media/SPF/Advisories/Scams/Annual-Scam-and-Cybercrime-Brief-2025.pdf
- SPF advisories behind the game content: fake buyers on marketplaces https://www.police.gov.sg/media-hub/news/2025/02/20250212_police_advisory_on-phishing_scams_involving_fake_buyers_on_online_marketplaces · job scams https://www.police.gov.sg/media-hub/news/2025/11/20251124_police_advisory_on_job_scams_involving_performing_tasks_on_online_platforms · government official impersonation https://www.police.gov.sg/media-hub/news/2025/08/20250822_police_advisory_on_government_official_impersonation_scams_involving_whatsapp_calls · investment scams https://www.police.gov.sg/media-hub/news/2025/04/20250420_police_advisory_on_investment_scams · parcel phishing https://www.police.gov.sg/media-hub/news/2024/20241122_police_advisory_on_increase_of_parcel_delivery_phishing_scams · WhatsApp takeover https://www.police.gov.sg/media-hub/news/2025/11/20251112_police_advisory_on_new_variant_of_whatsapp_account_takeover_scam · malware from ads https://www.police.gov.sg/media-hub/news/2024/09/20240917_police_advisory_on_malware_spread_through_fraudulent_facebook_posting · lucky draws https://www.police.gov.sg/media-hub/news/2026/07/20260731_police_advisory_on_lucky_draw_scam · concert tickets https://www.police.gov.sg/media-hub/news/2025/12/20251215_police_advisory_on_scams_involving_the_sale_of_concert_tickets
- Stat guess sources: SPF on 2025 figures https://www.police.gov.sg/media-hub/police-life/2026/02/scams-and-cybercrime-fell-by-almost-a-quarter-in-2025 · Mothership on SPF's first-half 2025 figures https://mothership.sg/2025/08/youths-adults-scam-victims-spf/ · MHA parliamentary reply (Sep 2025) https://www.mha.gov.sg/media-room/newsroom/quarterly-scam-losses-by-typology-from-2023-to-2025-victims-age-loss-recovery-rate-and-time-taken-to-freeze-funds/ · MDDI Perceptions of Digitalisation Survey (Oct 2025) https://www.mddi.gov.sg/newsroom/mddi-surveys-show-more-than-4-in-5-respondents-encounter-harmful-online-content--two-thirds-call-for-stronger-regulation/
- SCWO, online harms and SHECARES contacts: https://www.scwo.org.sg/advocacy-research/act-against-violence/online-harms

Full research write-up: "Guardline research: helpers, safeguarding, reporting and games" (Dec 2026).
