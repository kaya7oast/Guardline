# Game feel: making Reportle and Flagle feel better

Research notes, December 2026. Goal: more motion and feedback ("juice") in the games, without slowing play or hurting accessibility. Nothing here is built yet.

## What the references do

**Krillion** (the game Reportle's scoring is based on)
- 7 open-ended prompts a day, 25 seconds each. Answers land in rarity tiers (Plankton 10, Schooler 30, Rare 60, Deep Cut 85, One in a Krillion 100).
- Strong visual metaphor: you start at the ocean surface and **dive deeper as you score**. Progress is a place you travel to, not just a number.
- Rarity isn't only "% of players who gave it", and one commentator notes players get frustrated when tier boundaries aren't clear. For Reportle: keep showing the % and the tier rules on the reveal.
- Sources: [MobileSyrup](https://mobilesyrup.com/2026/11/30/trivia-game-krillion-dive-deep-rare-answers), [game guide](https://aiidelist.com/blog/krillion-game-guide-how-to-play-rare-answers)

**Wordle**
- Three micro-interactions do most of the work: a small **pop** when you type a letter, a **flip** that reveals each tile's colour one after another, and a **shake** on an invalid word.
- The flip doubles as feedback that your guess was submitted. Otherwise the screen stays plain, so the puzzle keeps the focus.
- Sources: [design critique](https://ixd.prattsi.org/2025/09/design-critique-wordle-website/), [build notes](https://buttondown.com/nuno/archive/30-days-of-vibe-coding-day-12-wordle/)

**Game feel and "juice" in general**
- Juice is feedback that is bigger than the input: a tap gives a pop, a glow and a sound, not just a colour change.
- It can be done with plain CSS animations. [juice-it](https://mccormick.cx/news/entries/css-animations-for-game-juice) is an MIT-licensed, CSS-only set of game-feel animations made for a browser game.
- Match effects to the core action. Screen shake and squash-and-stretch only fit some moments ([Game Developer](https://www.gamedeveloper.com/design/3-game-juice-techniques-from-slime-road)). Keep it "elevated, not overcooked" ([DreamHost](https://www.dreamhost.com/blog/micro-animations/)).
- Juice the HUD and menus too, not just the main action ([itch.io](https://itch.io/blog/1059831/making-a-game-feel-juicy-with-simple-effects)).

**Accessibility**
- WCAG 2.3.3 (AAA): motion triggered by interaction should be possible to turn off, unless it's essential ([W3C](https://w3.org/WAI/WCAG21/Understanding/animation-from-interactions)). Techniques: `prefers-reduced-motion` in CSS (C39) and in JS (SCR40).
- Reduced motion doesn't have to mean no feedback. Swap movement for fades and colour, or slow it down ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Media_Queries/Using_media_queries_for_accessibility), [Smashing](https://smashingmagazine.com/2023/11/creating-accessible-ui-animations), [web.dev](https://web.dev/learn/accessibility/motion)).
- Windows users turn this on with "Show animations: off", so many won't have it set. Worth adding our own "Reduce motion" switch next to the theme toggle.

## Proposals

### Reportle (password field theme)
Our equivalent of Krillion's dive is the **password getting stronger**. Make that visible.
1. **Typed-in password.** When an answer scores, its chunk types into the password bar letter by letter, in its tier colour, with a short glow.
2. **Strength meter fills.** A 6-segment meter under the password bar fills as the score grows. Each new tier reached gets a pulse.
3. **Tier reveal pop.** The verdict card scales in with a slight overshoot. Uncrackable and 2FA Legend get a burst of small lock icons.
4. **Answer bars grow.** On the reveal, the "possible answers" bars grow from 0 to their %, staggered, rarest last.
5. **Score ticks up** instead of jumping.
6. **Shake on "not on our list".** Input shakes, like Wordle's invalid word.
7. **Last 5 seconds.** The timer ring pulses and turns red (colour already changes).
8. **End screen.** The share grid squares flip in one by one (Wordle-style), then the final password types out.

### Flagle (phone chat theme)
1. **Message arrives like a real chat.** A typing indicator (three dots) for about a second, then the bubble slides up.
2. **Found flag.** Highlight sweeps across the phrase left to right, a "+1" floats up, the reason card slides in.
3. **Wrong tap.** Phrase shakes (already there), and a heart pops and fades.
4. **"I'm done" or out of lives.** Missed flags outline one after another.
5. **Perfect message.** Star burst.

### Hub and shell
- Cards already lift on hover. Add a check-mark draw when today's game is done.
- Fade between views (View Transitions API, with a no-op fallback).

## How to build it

- No new libraries. CSS keyframes, plus `element.animate()` (Web Animations API) for sequences and staggers.
- Most effects 150–400 ms. Never block input. Reportle's timer must not run while a reveal animation plays (it's already stopped once an answer locks).
- One helper, e.g. `motionOK()`, that checks `prefers-reduced-motion` **and** our own toggle. Reduced mode: fades and colour only.
- Optional extras, off by default: short sounds, and `navigator.vibrate()` on a wrong tap (Android only).

## Open questions for the team

- Sound: worth it for a school project, or skip?
- Should Reportle get a stronger visual metaphor, like Krillion's dive? For example, a vault door that opens wider as the password gets stronger.
- Play Krillion and Wordle for a few days and note each moment that feels good. That list is the best spec.
