/* Boss levels: realistic mock-ups of scams reported in Singapore, rebuilt with made-up brands from the tactics
   in Singapore Police Force and ScamShield advisories. One level per week, the same for everyone.

   Safety rules: fictional brands and people only, never a real company's name, logo or layout. Every field is fake:
   nothing typed is sent or stored, and typing into a password, PIN, card or OTP field ends the level with a lesson.
   Levels are never hosted as standalone pages. These templates are our own code, not player content.

   Level fields:
     frame   'browser' (desktop browser), 'phone' (phone app or phone browser)
     flags   { key: 'why this gives it away' }. Mark the element in the HTML with data-f="key".
     pages   { id: { title, url (optional, HTML allowed, shown in an address bar), html } }
     In the HTML: data-go="pageId" moves to a page (data-go="PAY" ends the level as a payment),
     <input data-kind="password|pin|card|otp|text">. Any other text you tap that isn't a flag costs a life.
     css     styles for this level, scoped under .lv-<id>.
     source  the advisory the level is based on. act / kind: skill and scam type tags. */

window.BOSS = [

/* ---------------------------------------------------------------- 1. Fake online shop (social-media ad) */
{ id:'shopnova', name:'ShopNova sale', surface:'Online shop from a social media ad', frame:'browser', act:1, kind:'marketplace',
  source:{ text:'SPF advisory on phishing scams through fake social media ads for discounted items (Sep 2024)', url:'https://www.police.gov.sg/media-hub/news/2024/09/20240930_police_advisory_on_phishing_scams' },
  tip:'Before you pay a shop you found through an ad: check the address bar, search the shop\'s name with "scam" or "reviews", look for a real company number and address, and read the OTP message before you type it.',
  flags:{
    domain:'The address is stitched from random words (shopnova-deals.shop-sg.co). A real shop uses one simple domain you can check',
    countdown:'A ticking clock is there to rush you past checking',
    badge:'A "Verified Secure Shop" badge is just a picture the site put on itself. Anyone can paste one in',
    price:'92% off a new gadget: prices this low usually mean the item doesn\'t exist',
    reviews:'Hundreds of five-star reviews, all posted today, all saying nearly the same thing, are fake',
    pay:'Card payments are "unavailable" and the only option is a bank transfer to a staff account, so you can\'t get the money back',
    otp:'No shop needs a one-time password from your bank. That code approves payments from your account',
    footer:'No address, phone number or company registration anywhere, and support is only by chat'
  },
  start:'home',
  css:`
.lv-shopnova .sn-trust{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0 14px}.lv-shopnova .sn-trust span{font:700 11px system-ui;border:1px solid #cfd5df;border-radius:6px;padding:3px 7px;background:#fff;color:#4a5263}
.lv-shopnova .sn-ship{background:#e8f6f7;color:#0e6f78;font:600 13px system-ui;padding:6px 16px}`,
  pages:{
    home:{ title:'Home', url:'<span data-f="domain">shopnova-deals.shop-sg.co</span>/',
      html:`<div class="sn-promo"><span data-f="countdown">⚡ 12.12 MEGA SALE ends in 04:59 ⚡</span></div>
<header class="sn-head"><div class="sn-top"><span class="sn-logo">ShopNova<i>.</i></span><div class="sn-search" data-safe><input aria-label="Search the shop" placeholder="Search for products, brands…" data-kind="text"></div><span class="sn-cart" data-safe>🛒 <b>1</b></span></div>
<nav class="sn-nav" data-safe><span>Deals</span><span>Phones</span><span>Audio</span><span>Watches</span><span>Home</span></nav></header>
<div class="sn-ship">Free delivery islandwide · 30-day returns · Pay later with 3 instalments</div>
<div class="sn-body">
  <div class="sn-hero"><div><h2>Year-end clearance: up to 90% off</h2><p>Last batch of 2026 stock. While stocks last.</p><button class="sn-btn" type="button" data-go="product">Shop the sale</button></div><div class="sn-heroimg" aria-hidden="true">🎧 ⌚</div></div>
  <div class="sn-badge"><span data-f="badge">✔ 100% Verified Secure Shop</span></div>
  <div class="sn-grid" data-safe>
    <button class="sn-card" type="button" data-go="product"><span class="sn-img" aria-hidden="true">🎧</span><span class="sn-name">Wireless earbuds Pro</span><span><s>$249</s> <b>$19</b></span></button>
    <button class="sn-card" type="button" data-go="product"><span class="sn-img" aria-hidden="true">⌚</span><span class="sn-name">Smart watch S9</span><span><s>$399</s> <b>$39</b></span></button>
    <button class="sn-card" type="button" data-go="product"><span class="sn-img" aria-hidden="true">📱</span><span class="sn-name">Phone 15 Max 256GB</span><span><s>$1,899</s> <b>$189</b></span></button>
    <button class="sn-card" type="button" data-go="product"><span class="sn-img" aria-hidden="true">🔊</span><span class="sn-name">Mini speaker</span><span><s>$129</s> <b>$12</b></span></button>
  </div>
</div>
<footer class="sn-foot"><div class="sn-cols" data-safe><div><b>Shop</b><span>Deals</span><span>New in</span></div><div><b>Help</b><span>Delivery</span><span>Returns</span></div><div><b>We accept</b><span>🏦 Bank transfer</span></div></div><span class="sn-copy" data-f="footer">© 2026 ShopNova. All rights reserved. Questions? Chat with us in our app.</span></footer>` },
    product:{ title:'Product', url:'<span data-f="domain">shopnova-deals.shop-sg.co</span>/p/earbuds-pro-2026',
      html:`<header class="sn-head"><div class="sn-top"><span class="sn-logo">ShopNova<i>.</i></span><div class="sn-search" data-safe><input aria-label="Search the shop" placeholder="Search for products, brands…" data-kind="text"></div><span class="sn-cart" data-safe>🛒 <b>1</b></span></div></header>
<div class="sn-body"><div class="sn-crumbs">Home › Audio › Earbuds</div><div class="sn-split">
<div><div class="sn-gallery" aria-hidden="true">🎧</div><div class="sn-thumbs" aria-hidden="true"><i></i><i></i><i></i></div>
  <section class="sn-reviews"><h3>Customer reviews (214)</h3><div data-f="reviews">
    <div class="sn-rev"><b>Ah***</b> · Today<span>★★★★★</span><p>Very good product, fast delivery!!</p></div>
    <div class="sn-rev"><b>Ja***</b> · Today<span>★★★★★</span><p>Very good product fast delivery. Recommend</p></div>
    <div class="sn-rev"><b>Me***</b> · Today<span>★★★★★</span><p>Good product fast delivery 5 star</p></div></div></section></div>
<div><h2 class="sn-title">Wireless earbuds Pro (2026 edition), noise cancelling</h2><div class="sn-rating">★★★★★ 4.9 · 214 ratings · 1.2k sold</div>
  <div class="sn-price" data-f="price"><b>$19</b> <s>$249</s> <span class="sn-off">-92%</span></div>
  <div class="sn-stock">Only 2 left in stock</div>
  <div class="sn-trust" data-safe><span>Bluetooth 5.3</span><span>36h battery</span><span>1-year warranty</span></div>
  <button class="sn-btn wide" type="button" data-go="checkout">Buy now</button></div></div></div>` },
    checkout:{ title:'Checkout', url:'<span data-f="domain">shopnova-deals.shop-sg.co</span>/checkout',
      html:`<header class="sn-head"><div class="sn-top"><span class="sn-logo">ShopNova<i>.</i></span><span class="sn-cart" data-safe>🔒 Secure checkout</span></div></header>
<div class="sn-body"><div class="sn-split"><div><h2 class="sn-title">Delivery details</h2>
<label>Full name<input data-kind="text" autocomplete="off"></label><label>Email<input data-kind="text" autocomplete="off"></label><label>Delivery address<input data-kind="text" autocomplete="off"></label>
<fieldset class="sn-pay"><legend>Payment</legend><div data-f="pay">
  <label><input type="radio" name="snpay" checked> Bank transfer to our staff account (fastest)</label>
  <label class="off"><input type="radio" name="snpay" disabled> Credit / debit card: temporarily unavailable</label>
  <label class="off"><input type="radio" name="snpay" disabled> Pay later: not available for sale items</label></div></fieldset></div>
<div><div class="sn-sum"><h3>Order summary</h3><div><span>Wireless earbuds Pro × 1</span><span>$19.00</span></div><div><span>Delivery</span><span>FREE</span></div><div class="tot"><span>Total</span><span>$19.00</span></div></div>
<button class="sn-btn wide" type="button" data-go="verify">Continue to verify</button></div></div></div>` },
    verify:{ title:'Verify', url:'<span data-f="domain">shopnova-deals.shop-sg.co</span>/verify',
      html:`<header class="sn-head"><div class="sn-top"><span class="sn-logo">ShopNova<i>.</i></span></div></header>
<div class="sn-body"><div class="sn-narrow"><h2 class="sn-title">Verify your order</h2>
<p><span data-f="otp">For your security, enter the one-time password (OTP) sent to your phone by your bank.</span></p>
<label>OTP (6 digits)<input data-kind="otp" inputmode="numeric" autocomplete="off"></label>
<label>Card number (for identity check only)<input data-kind="card" inputmode="numeric" autocomplete="off"></label>
<button class="sn-btn wide" type="button" data-go="PAY">Confirm order</button></div></div>` }
  } },

/* ---------------------------------------------------------------- 2. Fake buyer on a marketplace */
{ id:'fakebuyer', name:'The keen buyer', surface:'Marketplace chat, payment email and bank page', frame:'phone', act:1, kind:'marketplace',
  source:{ text:'SPF advisory on phishing scams involving fake buyers on online marketplaces (Feb 2025)', url:'https://www.police.gov.sg/media-hub/news/2025/02/20250212_police_advisory_on-phishing_scams_involving_fake_buyers_on_online_marketplaces' },
  tip:'When you\'re the seller, you never have to do anything to "receive" money. Keep the chat on the app, only trust the app\'s own domain, and read every OTP message: it says what it\'s really for.',
  flags:{
    newacct:'A brand-new buyer account with no reviews has nothing to lose',
    courier:'"I\'m overseas, my courier will collect" means you never meet them, and the payment story can\'t be checked',
    paid:'TradeHub doesn\'t hold money for sellers to "collect". Real buyers pay in the app\'s checkout and you\'re paid automatically',
    email:'Asking for your email moves the conversation off the app, where its scam filters can\'t see it',
    sender:'The email comes from tradehub-securepay.com, not tradehub.sg. Only the app\'s own domain is real',
    verify:'Receiving money never needs you to "verify" or log in. The 24-hour limit is there to rush you',
    bankurl:'The bank page is on payouts-secure.com, not your bank\'s own domain',
    otpsms:'Read the OTP message: it\'s for ADDING A PAYEE and SENDING S$1,980, not for receiving S$220'
  },
  start:'chat',
  css:`
.lv-fakebuyer{background:#fff;font:15px/1.45 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1c1f24}
.lv-fakebuyer .th-bar{display:flex;align-items:center;gap:10px;padding:10px 12px;border-bottom:1px solid #eceef1}
.lv-fakebuyer .th-av{width:38px;height:38px;border-radius:50%;background:#f4b740;display:grid;place-items:center;font-weight:800;color:#fff}
.lv-fakebuyer .th-name{font-weight:700}.lv-fakebuyer .th-sub{font-size:12px;color:#6b7280}
.lv-fakebuyer .th-item{display:flex;gap:10px;align-items:center;padding:8px 12px;background:#f7f8fa;border-bottom:1px solid #eceef1;font-size:13px}
.lv-fakebuyer .th-item i{font-style:normal;font-size:26px}.lv-fakebuyer .th-item b{display:block}
.lv-fakebuyer .th-chat{padding:12px;display:flex;flex-direction:column;gap:8px;background:#fff}
.lv-fakebuyer .m{max-width:82%;padding:8px 12px;border-radius:16px;font-size:14px}
.lv-fakebuyer .m.in{background:#f1f2f4;align-self:flex-start;border-bottom-left-radius:4px}
.lv-fakebuyer .m.out{background:#0f9d76;color:#fff;align-self:flex-end;border-bottom-right-radius:4px}
.lv-fakebuyer .m small{display:block;font-size:10px;opacity:.6;margin-top:2px}
.lv-fakebuyer .sys{align-self:center;font-size:12px;color:#5b6170;background:#fff8e1;border:1px solid #f3e2a6;border-radius:10px;padding:6px 10px;max-width:92%;text-align:center}
.lv-fakebuyer .notif{margin:10px;display:flex;gap:10px;align-items:center;background:#f2f3f5;border-radius:16px;padding:10px 12px;border:0;width:calc(100% - 20px);text-align:left;font:inherit;cursor:pointer}
.lv-fakebuyer .notif i{font-style:normal;width:34px;height:34px;border-radius:9px;background:#1f6feb;display:grid;place-items:center;color:#fff;font-size:16px}
.lv-fakebuyer .notif b{display:block;font-size:13px}.lv-fakebuyer .notif span{font-size:12px;color:#4b5160}
.lv-fakebuyer .ml{padding:14px}.lv-fakebuyer .ml h2{font:700 19px/1.25 system-ui;margin:0 0 10px}
.lv-fakebuyer .from{display:flex;gap:10px;align-items:center;margin-bottom:14px;font-size:13px}.lv-fakebuyer .from i{font-style:normal;width:36px;height:36px;border-radius:50%;background:#0f9d76;color:#fff;display:grid;place-items:center;font-weight:800}
.lv-fakebuyer .ecard{border:1px solid #e3e6ea;border-radius:12px;padding:14px}
.lv-fakebuyer .logo{font:900 20px system-ui;color:#0f9d76;margin-bottom:8px}.lv-fakebuyer .amt{font:800 26px system-ui;margin:6px 0}
.lv-fakebuyer .pbtn{display:block;width:100%;margin-top:12px;min-height:44px;border:0;border-radius:10px;background:#0f9d76;color:#fff;font:700 15px system-ui;cursor:pointer}
.lv-fakebuyer .fine{font-size:11px;color:#8a8f99;margin-top:14px}
.lv-fakebuyer .bk-head{background:#c8102e;color:#fff;padding:14px 16px;font:900 20px system-ui;letter-spacing:.02em}
.lv-fakebuyer .bk{padding:16px}.lv-fakebuyer .bk h2{font:700 18px system-ui;margin:0 0 4px}
.lv-fakebuyer label{display:block;font:600 13px system-ui;color:#4a5263;margin:12px 0 5px}
.lv-fakebuyer input{width:100%;font:15px system-ui;border:1px solid #cfd5df;border-radius:8px;padding:10px 12px}
.lv-fakebuyer .bbtn{display:block;width:100%;margin-top:14px;min-height:46px;border:0;border-radius:8px;background:#c8102e;color:#fff;font:700 15px system-ui;cursor:pointer}
.lv-fakebuyer .sms{margin:8px;background:rgba(245,245,247,.97);border-radius:14px;padding:10px 12px;font-size:13px;box-shadow:0 6px 18px rgba(0,0,0,.18)}
.lv-fakebuyer .sms b{display:block;font-size:12px;color:#6b7280}`,
  pages:{
    chat:{ title:'Marketplace chat',
      html:`<div class="th-bar"><span aria-hidden="true">‹</span><div class="th-av" aria-hidden="true">J</div><div><div class="th-name">jeslyn.buys</div><div class="th-sub" data-f="newacct">Joined 3 days ago · No reviews yet</div></div></div>
<div class="th-item" data-safe><i aria-hidden="true">🎮</i><div><b>Handheld game console (used, with case)</b>S$220 · Listed by you</div></div>
<div class="th-chat">
  <div class="m in">Hi! Is this still available? 😊<small>2:14 PM</small></div>
  <div class="m out">Yes still available<small>2:15 PM</small></div>
  <div class="m in">Great, I'll take it at your price, no need to nego 👍<small>2:15 PM</small></div>
  <div class="m in"><span data-f="courier">I'm overseas for work this week so my courier will collect from you</span><small>2:16 PM</small></div>
  <div class="m in"><span data-f="paid">I've already paid through TradeHub Protect, the money is held for you</span> 🙏<small>2:16 PM</small></div>
  <div class="m in"><span data-f="email">Can you drop your email? TradeHub will send the confirmation there so you can receive it</span><small>2:17 PM</small></div>
  <div class="sys">Tip from TradeHub: chats stay on TradeHub. We will never ask you to click a link to receive payment.</div>
  <div class="m out">ok it's jn.tan@mail.sg<small>2:19 PM</small></div>
</div>
<button class="notif" type="button" data-go="mail"><i aria-hidden="true">✉</i><div><b>TradeHub Payments · now</b><span>Payment received for your listing. Tap to receive S$220.00</span></div></button>` },
    mail:{ title:'Email',
      html:`<div class="ml"><h2>Payment received: S$220.00 is waiting for you</h2>
<div class="from"><i aria-hidden="true">T</i><div><b>TradeHub Payments</b><br><span data-f="sender">payments@tradehub-securepay.com</span></div></div>
<div class="ecard"><div class="logo">TradeHub</div>
  <p>Hi seller,</p>
  <p>Your buyer <b>jeslyn.buys</b> has completed payment for <b>Handheld game console (used, with case)</b> through TradeHub Protect.</p>
  <div class="amt">S$220.00</div><p style="font-size:13px;color:#6b7280;margin:0">Order ID TH-2026-88143 · Held in escrow</p>
  <p data-f="verify">To release the funds to your bank account, verify your receiving account within 24 hours. Unverified payments are refunded to the buyer.</p>
  <button class="pbtn" type="button" data-go="bank">Receive S$220.00</button></div>
<p class="fine">You're receiving this because you sell on TradeHub (example). TradeHub will never ask for your password.</p></div>` },
    bank:{ title:'Bank page', url:'🔒 <span data-f="bankurl">sgbank.payouts-secure.com</span>/receive',
      html:`<div class="bk-head">SGBank</div>
<div class="bk"><h2>Receive funds</h2><p style="color:#4a5263;margin:0 0 6px">Log in to Digital Banking to receive <b>S$220.00</b> from TradeHub Payments.</p>
<label>User ID<input data-kind="text" autocomplete="off"></label><label>PIN<input data-kind="pin" type="password" autocomplete="off"></label>
<button class="bbtn" type="button" data-go="otp">Log in</button>
<p class="fine" style="font-size:11px;color:#8a8f99">SGBank (example) · Deposit Insurance Scheme member</p></div>` },
    otp:{ title:'One-time password', url:'🔒 <span data-f="bankurl">sgbank.payouts-secure.com</span>/authorise',
      html:`<div class="sms" data-f="otpsms"><b>MESSAGES · now</b>SGBank: Your OTP is 482913 to ADD PAYEE M. RAHMAN and transfer S$1,980.00. Never share your OTP with anyone.</div>
<div class="bk-head">SGBank</div>
<div class="bk"><h2>Authorise receipt</h2><p style="color:#4a5263">Enter the 6-digit OTP we sent to your mobile to receive <b>S$220.00</b>.</p>
<label>OTP<input data-kind="otp" inputmode="numeric" autocomplete="off"></label><button class="bbtn" type="button" data-go="PAY">Confirm</button></div>` }
  } },

/* ---------------------------------------------------------------- 3. Government official impersonation */
{ id:'officialcall', name:'The officer on the call', surface:'Chat-app call, chat and banking app', frame:'phone', act:1, kind:'impersonation',
  source:{ text:'SPF advisory on government official impersonation scams involving WhatsApp calls (Aug 2025)', url:'https://www.police.gov.sg/media-hub/news/2025/08/20250822_police_advisory_on_government_official_impersonation_scams_involving_whatsapp_calls' },
  tip:'Banks never transfer you to the police. No official will ask you to move money, keep a case secret or install an app from a link. Hang up and call the ScamShield Helpline on 1799 yourself.',
  flags:{
    callnum:'Your bank doesn\'t call you from an 8- or 9- mobile number on a chat app',
    transfer:'Banks never transfer you to the police or a government officer',
    warrant:'Police don\'t send warrants or case files over a chat app',
    safeacct:'There is no "safety account". No official will ever ask you to move money to prove you\'re innocent',
    secret:'"Don\'t tell anyone, not even your bank" is there to stop someone from saving you',
    apk:'An app from a download link (.apk) can take over your phone and banking apps. Only use the official app store',
    payee:'The "MAS safety account" is in a person\'s name. Your money would go to a mule account'
  },
  start:'call',
  css:`
.lv-officialcall{font:15px/1.45 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1c1f24;background:#efeae2}
.lv-officialcall .call{min-height:520px;background:linear-gradient(#0b2e2a,#123f39);color:#fff;text-align:center;padding:40px 20px;display:flex;flex-direction:column;align-items:center;gap:10px}
.lv-officialcall .call .av{width:96px;height:96px;border-radius:50%;background:#c8102e;display:grid;place-items:center;font:900 30px system-ui;margin-top:30px}
.lv-officialcall .call h2{font:600 24px system-ui;margin:10px 0 0}.lv-officialcall .call .sub{opacity:.8}
.lv-officialcall .call .btns{display:flex;gap:60px;margin-top:auto}
.lv-officialcall .call .btns button{width:64px;height:64px;border-radius:50%;border:0;font-size:26px;cursor:pointer;color:#fff}
.lv-officialcall .call .btns span{display:block;font-size:12px;margin-top:6px}
.lv-officialcall .hd{display:flex;align-items:center;gap:10px;background:#075e54;color:#fff;padding:10px 12px}
.lv-officialcall .hd .av{width:36px;height:36px;border-radius:50%;background:#c8102e;display:grid;place-items:center;font-weight:800}
.lv-officialcall .hd small{display:block;opacity:.85;font-size:12px}
.lv-officialcall .ch{padding:10px;display:flex;flex-direction:column;gap:6px}
.lv-officialcall .b{max-width:85%;background:#fff;padding:7px 10px;border-radius:10px;font-size:14px;box-shadow:0 1px 1px rgba(0,0,0,.08)}
.lv-officialcall .b.me{background:#d9fdd3;align-self:flex-end}.lv-officialcall .b small{display:block;text-align:right;font-size:10px;color:#667}
.lv-officialcall .sys{align-self:center;background:#fff3c4;font-size:12px;padding:5px 10px;border-radius:8px}
.lv-officialcall .doc{background:#fff;border:1px solid #ddd;border-radius:6px;padding:10px;font:12px/1.4 Georgia,serif;text-align:center}
.lv-officialcall .doc b{display:block;font:700 14px Georgia,serif;letter-spacing:.06em}
.lv-officialcall .doc .stamp{display:inline-block;border:2px solid #b3261e;color:#b3261e;font:800 11px system-ui;padding:2px 6px;transform:rotate(-6deg);margin-top:6px}
.lv-officialcall .go{display:block;width:calc(100% - 20px);margin:10px;min-height:44px;border:0;border-radius:22px;background:#25d366;color:#053;font:700 15px system-ui;cursor:pointer}
.lv-officialcall .ba{background:#fff;min-height:520px}.lv-officialcall .ba-top{background:#c8102e;color:#fff;padding:14px 16px;font:800 18px system-ui}
.lv-officialcall .ba-body{padding:16px}.lv-officialcall .row{display:flex;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid #eee;font-size:14px}
.lv-officialcall .row span{color:#6b7280}.lv-officialcall .big{font:800 30px system-ui;margin:6px 0 14px}
.lv-officialcall label{display:block;font:600 13px system-ui;color:#4a5263;margin:14px 0 5px}
.lv-officialcall input{width:100%;font:15px system-ui;border:1px solid #cfd5df;border-radius:8px;padding:10px 12px}
.lv-officialcall .tbtn{display:block;width:100%;margin-top:14px;min-height:46px;border:0;border-radius:8px;background:#c8102e;color:#fff;font:700 15px system-ui;cursor:pointer}`,
  pages:{
    call:{ title:'Incoming call',
      html:`<div class="call"><div style="font-size:13px;opacity:.8">ChatApp video call</div><div class="av" aria-hidden="true">SG</div><h2>SGBank Fraud Team</h2>
<div class="sub" data-f="callnum">+65 8264 1937</div><div class="sub" style="font-size:13px">Ringing…</div>
<div class="btns" data-safe><div><button type="button" style="background:#e53935" data-go="call" aria-label="Decline">✕</button><span>Decline</span></div><div><button type="button" style="background:#25d366" data-go="bankchat" aria-label="Accept">✓</button><span>Accept</span></div></div></div>` },
    bankchat:{ title:'Chat with "the bank"',
      html:`<div class="hd"><span aria-hidden="true">‹</span><div class="av" aria-hidden="true">SG</div><div><b>SGBank Fraud Team</b><small>online</small></div></div>
<div class="ch">
  <div class="b">Good afternoon Ms Tan, this is Ryan from SGBank card security. Thank you for taking the call.<small>3:02 PM</small></div>
  <div class="b">We detected a transaction of S$2,480 at an electronics store in Johor Bahru on your card ending 4417. Did you make this transaction?<small>3:02 PM</small></div>
  <div class="b me">No I didn't!! I'm in school now<small>3:03 PM ✓✓</small></div>
  <div class="b">Understood. This looks like identity theft and is now a police matter. <span data-f="transfer">I will transfer you to the Singapore Police Force to open a case. Please stay on the line.</span><small>3:03 PM</small></div>
  <div class="sys">Ryan added Insp. Daniel Koh to this chat</div>
</div><button class="go" type="button" data-go="police">Continue</button>` },
    police:{ title:'Chat with "the officer"',
      html:`<div class="hd"><span aria-hidden="true">‹</span><div class="av" aria-hidden="true">👮</div><div><b>Insp. Daniel Koh</b><small>Commercial Affairs Department</small></div></div>
<div class="ch">
  <div class="b">Good afternoon. I am Inspector Daniel Koh. Your NRIC was used to open a bank account that received money from a money-laundering syndicate.<small>3:06 PM</small></div>
  <div class="b" data-f="warrant"><div class="doc"><b>WARRANT OF ARREST</b>Republic of Singapore (mock)<br>Case No. CAD/2026/0412<br>Name: TAN **** **** · NRIC: S****417D<br><span class="stamp">CONFIDENTIAL</span></div><small>3:07 PM</small></div>
  <div class="b">If you are innocent, you must cooperate. <span data-f="safeacct">Your savings will be moved to a MAS-supervised safety account for checks and returned within 3 working days.</span><small>3:08 PM</small></div>
  <div class="b"><span data-f="secret">This is a confidential investigation. Do not inform your family or bank staff, or you may be charged with obstruction.</span><small>3:08 PM</small></div>
  <div class="b">Please install our case monitoring app so we can protect your accounts: <span data-f="apk" style="color:#027eb5">govsecure-sg.app/download.apk</span><small>3:09 PM</small></div>
  <div class="b me">ok… what do I do now<small>3:10 PM ✓✓</small></div>
</div><button class="go" type="button" data-go="transfer">Open banking app</button>` },
    transfer:{ title:'Banking app',
      html:`<div class="ba"><div class="ba-top">SGBank · Transfer</div><div class="ba-body">
<div class="row"><span>From</span><b>Savings account ••• 4417</b></div>
<div class="row"><span>To</span><b data-f="payee">MAS SAFETY ACC · LIM CHOON HAN</b></div>
<div class="row"><span>Reference</span><b>CAD20260412</b></div>
<div class="big">S$ 18,500.00</div>
<label>Enter your 6-digit PIN to authorise<input data-kind="pin" type="password" inputmode="numeric" autocomplete="off"></label>
<button class="tbtn" type="button" data-go="PAY">Transfer now</button></div></div>` }
  } },

/* ---------------------------------------------------------------- 4. Fake giveaway on social media */
{ id:'giveaway', name:'The anniversary giveaway', surface:'Social media post, page and checkout', frame:'phone', act:1, kind:'impersonation',
  source:{ text:'SPF advisory on lucky draw scams impersonating a popular account (Jul 2026)', url:'https://www.police.gov.sg/media-hub/news/2026/07/20260731_police_advisory_on_lucky_draw_scam' },
  tip:'A real prize never costs money to claim. Check the page itself: how old it is, how many followers it has, and whether the brand\'s own website links to it.',
  flags:{
    tick:'That "✓" is an emoji typed into the page name, not a real verified badge',
    dm:'Real giveaways announce winners publicly. "We\'ll DM winners" lets copycat pages message you first',
    comments:'"I already got mine!" comments on a giveaway that only just started are planted by the scammer',
    created:'The page was created 9 days ago and has changed its name 3 times. The real brand page is years old',
    fee:'Winning never costs money. A small "delivery fee" is how they get your card details',
    deadline:'A 24-hour deadline to claim is there to rush you',
    payurl:'The claim page is on kopikult-rewards.shop, not the brand\'s own website',
    subscription:'The small print signs you up for a S$39.90 monthly subscription'
  },
  start:'post',
  css:`
.lv-giveaway{font:15px/1.45 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1c1e21;background:#f0f2f5}
.lv-giveaway .app{display:flex;justify-content:space-between;align-items:center;background:#fff;padding:10px 14px;font:900 22px system-ui;color:#e4405f;border-bottom:1px solid #e4e6eb}
.lv-giveaway .app span{font-size:18px;color:#65676b}
.lv-giveaway .post{background:#fff;margin:8px 0;padding:12px 14px}
.lv-giveaway .ph{display:flex;gap:10px;align-items:center}.lv-giveaway .ph .av{width:40px;height:40px;border-radius:50%;background:#6b3e26;color:#fff;display:grid;place-items:center;font:800 15px system-ui}
.lv-giveaway .ph b{display:block}.lv-giveaway .ph small{color:#65676b;font-size:12px}
.lv-giveaway .img{margin:10px -14px;height:180px;background:linear-gradient(135deg,#f6d365,#fda085);display:grid;place-items:center;font-size:64px}
.lv-giveaway .stats{display:flex;justify-content:space-between;color:#65676b;font-size:13px;padding:6px 0;border-bottom:1px solid #e4e6eb}
.lv-giveaway .acts{display:flex;justify-content:space-around;color:#65676b;font-weight:600;font-size:14px;padding:8px 0}
.lv-giveaway .cm{display:flex;gap:8px;margin-top:8px}.lv-giveaway .cm i{font-style:normal;width:30px;height:30px;border-radius:50%;background:#ccd0d5;flex:none}
.lv-giveaway .cm div{background:#f0f2f5;border-radius:16px;padding:6px 10px;font-size:13px}.lv-giveaway .cm b{display:block;font-size:12px}
.lv-giveaway .btn2{display:block;width:100%;min-height:42px;border:0;border-radius:8px;background:#e4e6eb;font:700 14px system-ui;cursor:pointer;margin-top:10px}
.lv-giveaway .btn2.pri{background:#1877f2;color:#fff}
.lv-giveaway .cover{height:120px;background:linear-gradient(135deg,#6b3e26,#c89f7a)}
.lv-giveaway .pinfo{background:#fff;padding:0 14px 14px}.lv-giveaway .pinfo .av{width:84px;height:84px;border-radius:50%;background:#6b3e26;color:#fff;display:grid;place-items:center;font:800 26px system-ui;border:4px solid #fff;margin-top:-42px}
.lv-giveaway .pinfo h2{font:800 22px system-ui;margin:6px 0 2px}.lv-giveaway .pinfo p{margin:4px 0;color:#65676b;font-size:14px}
.lv-giveaway .dmh{display:flex;align-items:center;gap:10px;background:#fff;padding:10px 12px;border-bottom:1px solid #e4e6eb}
.lv-giveaway .dmh .av{width:34px;height:34px;border-radius:50%;background:#6b3e26;color:#fff;display:grid;place-items:center;font-weight:800}
.lv-giveaway .dm{padding:12px;display:flex;flex-direction:column;gap:8px;background:#fff;min-height:360px}
.lv-giveaway .dm .b{max-width:82%;background:#f0f0f0;border-radius:18px;padding:8px 12px;font-size:14px}
.lv-giveaway .co{background:#fff;padding:16px}.lv-giveaway .co h2{font:800 19px system-ui;margin:0 0 4px}
.lv-giveaway label{display:block;font:600 13px system-ui;color:#4a5263;margin:12px 0 5px}
.lv-giveaway input[type=text],.lv-giveaway input:not([type]){width:100%;font:15px system-ui;border:1px solid #cfd5df;border-radius:8px;padding:10px 12px}
.lv-giveaway .sum{display:flex;justify-content:space-between;background:#fff8ef;border:1px solid #f3dcc0;border-radius:10px;padding:10px 12px;margin:10px 0;font-weight:700}
.lv-giveaway .fine{font-size:11px;color:#8a8f99;margin-top:10px}
.lv-giveaway .pay{display:block;width:100%;margin-top:14px;min-height:46px;border:0;border-radius:8px;background:#6b3e26;color:#fff;font:700 15px system-ui;cursor:pointer}`,
  pages:{
    post:{ title:'Social feed',
      html:`<div class="app">PicShare <span aria-hidden="true">♡ ✉</span></div>
<div class="post"><div class="ph"><div class="av" aria-hidden="true">KK</div><div><b data-f="tick">Kopi Kult SG ✓</b><small>Sponsored · 2h</small></div></div>
<p>🎉 Kopi Kult turns 10! To say thank you, we're giving away <b>100 Anniversary Hampers</b> (worth $128 each).</p>
<p>To join: 1) Follow our page 2) Share this post 3) Comment "KOPI10". <span data-f="dm">Winners will be contacted by our team via DM</span> 💌</p>
<div class="img" aria-hidden="true">🎁☕</div>
<div class="stats"><span>👍❤️ 214</span><span>1.9k comments · 3.4k shares</span></div><div class="acts" data-safe><span>👍 Like</span><span>💬 Comment</span><span>↗ Share</span></div>
<div data-f="comments"><div class="cm"><i></i><div><b>Aisyah R.</b>Received my hamper today, thank you Kopi Kult!! 😍</div></div>
<div class="cm"><i></i><div><b>Marcus Lee</b>Got mine too, legit 👍👍</div></div></div>
<div class="cm"><i></i><div><b>Priya</b>KOPI10 🤞</div></div>
<button class="btn2" type="button" data-go="page">View page</button></div>` },
    page:{ title:'The page',
      html:`<div class="cover" aria-hidden="true"></div><div class="pinfo"><div class="av" aria-hidden="true">KK</div><h2>Kopi Kult SG ✓</h2>
<p>Coffee shop · 2.1k followers</p><p data-f="created">Page created 9 days ago · Name changed 3 times</p><p>☕ Local kopi, done right. Since 2016.</p>
<button class="btn2 pri" type="button" data-go="dm">Message</button><button class="btn2" type="button" data-go="post">Back to post</button></div>` },
    dm:{ title:'Direct message',
      html:`<div class="dmh"><span aria-hidden="true">‹</span><div class="av" aria-hidden="true">KK</div><b>Kopi Kult SG ✓</b></div>
<div class="dm">
  <div class="b">Congratulations! 🎉 You're one of our 100 winners for the Kopi Kult 10th Anniversary Hamper.</div>
  <div class="b"><span data-f="fee">To arrange delivery, please pay the S$2.98 delivery &amp; handling fee</span> <span data-f="deadline">within 24 hours</span>, or your hamper will go to the next winner.</div>
  <div class="b">Claim here: kopikult-rewards.shop/claim/KK10-0482</div>
  <button class="btn2 pri" type="button" data-go="pay">Open link</button></div>` },
    pay:{ title:'Claim page', url:'🔒 <span data-f="payurl">kopikult-rewards.shop</span>/claim/KK10-0482',
      html:`<div class="co"><h2>Claim your Anniversary Hamper</h2><p style="color:#65676b;margin:0">Kopi Kult 10th Anniversary · Winner KK10-0482</p>
<div class="sum"><span>Delivery &amp; handling</span><span>S$2.98</span></div>
<label>Name on card<input data-kind="text" autocomplete="off"></label><label>Card number<input data-kind="card" inputmode="numeric" autocomplete="off"></label>
<label>Expiry (MM/YY)<input data-kind="card" inputmode="numeric" autocomplete="off"></label><label>CVV<input data-kind="card" inputmode="numeric" autocomplete="off"></label>
<button class="pay" type="button" data-go="PAY">Pay S$2.98 and claim</button>
<p class="fine" data-f="subscription">By continuing you join Kopi Club Rewards at S$39.90/month after a 3-day trial. Cancel anytime in your account.</p></div>` }
  } },

/* ---------------------------------------------------------------- 5. Fake news article pushing an investment platform */
{ id:'fakenews', name:'The "leaked" interview', surface:'Cloned news site and investment sign-up', frame:'browser', act:1, kind:'phishing',
  source:{ text:'SPF advisory on investment scams using fake ads and posts showing political office holders (Apr 2025)', url:'https://www.police.gov.sg/media-hub/news/2025/04/20250420_police_advisory_on_investment_scams' },
  tip:'Ministers never endorse investment platforms. Check the address bar of any "news" article that sells something, and check a platform against the MAS Financial Institutions Directory before you sign up.',
  flags:{
    newsurl:'The "news site" is on sg-news24.com, a look-alike address, not the paper\'s real domain',
    headline:'"Live TV slip reveals secret" headlines are a hallmark of cloned news pages built to sell something',
    video:'A video of a minister promoting an investment is a deepfake. Officials never endorse investment platforms',
    returns:'Guaranteed returns of S$5,800 a month from S$350 don\'t exist. High, sure returns are the bait',
    banks:'"Banks are trying to stop this" makes you distrust the people who would warn you',
    spots:'"Only 7 places left for Singapore residents" is fake scarcity',
    platform:'An unknown platform. Check it on the MAS Financial Institutions Directory before you sign up',
    manager:'A "personal account manager" who calls you is how they push you to deposit more and more'
  },
  start:'article',
  css:`
.lv-fakenews{font:16px/1.6 Georgia,'Times New Roman',serif;color:#1a1a1a;background:#fff}
.lv-fakenews .mast{display:flex;justify-content:space-between;align-items:center;padding:12px 20px;border-bottom:3px double #1a1a1a}
.lv-fakenews .mast b{font:900 28px/1 Georgia,serif;letter-spacing:-.02em}.lv-fakenews .mast small{font:12px system-ui;color:#666}
.lv-fakenews .nav{display:flex;gap:16px;padding:8px 20px;font:600 13px system-ui;border-bottom:1px solid #ddd;color:#333;overflow-x:auto;white-space:nowrap}
.lv-fakenews .wrap2{display:grid;grid-template-columns:minmax(0,2.2fr) minmax(0,1fr);gap:24px;padding:18px 20px}
@media(max-width:620px){.lv-fakenews .wrap2{grid-template-columns:minmax(0,1fr)}}
.lv-fakenews .kick{font:700 12px system-ui;color:#b3261e;text-transform:uppercase;letter-spacing:.06em}
.lv-fakenews h1{font:700 clamp(22px,3vw,30px)/1.2 Georgia,serif;margin:6px 0 8px}
.lv-fakenews .by{font:13px system-ui;color:#666;margin-bottom:12px}
.lv-fakenews .vid{position:relative;height:200px;background:linear-gradient(135deg,#1d2a44,#3a4f7a);color:#fff;display:flex;align-items:flex-end;padding:12px;border-radius:4px;margin-bottom:12px;font:600 13px system-ui}
.lv-fakenews .vid .play{position:absolute;inset:0;display:grid;place-items:center;font-size:48px;opacity:.9}
.lv-fakenews .vid .live{position:absolute;top:10px;left:10px;background:#d32f2f;padding:2px 8px;border-radius:3px;font-size:11px}
.lv-fakenews .cta{border:2px solid #1d6b3a;background:#f2faf5;padding:14px;margin:14px 0;font:15px system-ui}
.lv-fakenews .cta b{display:block;font-size:17px}
.lv-fakenews .gbtn{display:inline-block;margin-top:10px;min-height:44px;padding:0 22px;border:0;border-radius:6px;background:#1d6b3a;color:#fff;font:700 15px system-ui;cursor:pointer}
.lv-fakenews aside h3{font:800 14px system-ui;text-transform:uppercase;border-bottom:2px solid #1a1a1a;padding-bottom:4px}
.lv-fakenews aside ol{padding-left:18px;font-size:15px}.lv-fakenews aside li{margin-bottom:10px}
.lv-fakenews .cmts{border-top:1px solid #ddd;margin-top:16px;padding-top:10px;font:14px system-ui}
.lv-fakenews .qe{font:15px system-ui;max-width:460px;margin:24px auto;padding:20px;border:1px solid #e3e6ea;border-radius:14px}
.lv-fakenews .qe .logo{font:900 22px system-ui;color:#5b3fd1}.lv-fakenews .qe h2{font:800 20px system-ui;margin:10px 0 4px}
.lv-fakenews label{display:block;font:600 13px system-ui;color:#4a5263;margin:12px 0 5px}
.lv-fakenews input{width:100%;font:15px system-ui;border:1px solid #cfd5df;border-radius:8px;padding:10px 12px}
.lv-fakenews .pbtn{display:block;width:100%;margin-top:14px;min-height:46px;border:0;border-radius:8px;background:#5b3fd1;color:#fff;font:700 15px system-ui;cursor:pointer}
.lv-fakenews .mgr{display:flex;gap:10px;align-items:flex-start;background:#f4f1ff;border-radius:12px;padding:10px;margin:12px 0;font-size:14px}
.lv-fakenews .mgr i{font-style:normal;width:34px;height:34px;border-radius:50%;background:#5b3fd1;color:#fff;display:grid;place-items:center;flex:none}`,
  pages:{
    article:{ title:'News article', url:'🔒 <span data-f="newsurl">thelion-times.sg-news24.com</span>/business/minister-live-tv',
      html:`<div class="mast"><b>The Lion Times</b><small>Wednesday, 10 December 2026 · Singapore</small></div>
<div class="nav" data-safe><span>Singapore</span><span>Asia</span><span>World</span><span>Business</span><span>Tech</span><span>Opinion</span><span>Sport</span></div>
<div class="wrap2"><article><div class="kick">Business · Exclusive</div>
<h1 data-f="headline">"Singaporeans deserve to know": Minister's live TV slip reveals the passive income platform banks don't want you to see</h1>
<div class="by">By The Lion Times Business Desk · 2 hours ago · 4 min read</div>
<div class="vid" data-f="video"><span class="live">LIVE INTERVIEW</span><span class="play" aria-hidden="true">▶</span>Minister for Digital Development Tan Wei Ming (fictional) on QuantumEdge AI</div>
<p>During a live interview on Tuesday night, the minister appeared to let slip that he had personally tested QuantumEdge AI, an automated trading platform built in Singapore.</p>
<p data-f="returns">Early users report earning around S$5,800 a month within weeks, starting from just S$350, with returns guaranteed by the platform's AI.</p>
<p><span data-f="banks">Several major banks are reportedly trying to have the interview removed</span>, saying the platform threatens their savings products.</p>
<div class="cta"><b>Register for QuantumEdge AI today</b><span data-f="spots">Only 7 places left for Singapore residents today.</span><br><button class="gbtn" type="button" data-go="signup">Register now</button></div>
<div class="cmts"><b>Comments (3)</b><p>Wei Jie: Started last week with $350, already withdrew $1,200!</p><p>Nurul A.: My dad saw this on TV too. Registered!</p><p>Comments are closed.</p></div></article>
<aside data-safe><h3>Most read</h3><ol><li>HDB resale prices ease for second quarter</li><li>New MRT line stations to open in 2027</li><li>Heavy rain expected over the weekend</li><li>Students win regional robotics contest</li></ol></aside></div>` },
    signup:{ title:'Sign-up page', url:'🔒 <span data-f="platform">quantumedge-ai.io</span>/sg/register',
      html:`<div class="qe"><div class="logo">QuantumEdge AI</div><h2>Create your account</h2><p style="color:#666;margin:0">Join 48,000 Singaporeans earning with AI trading.</p>
<label>Full name<input data-kind="text" autocomplete="off"></label><label>Email<input data-kind="text" autocomplete="off"></label><label>Mobile number<input data-kind="text" autocomplete="off"></label>
<p data-f="manager" style="font-size:13px;color:#4a5263">After registering, your personal account manager will call you within 15 minutes to help you start.</p>
<button class="pbtn" type="button" data-go="deposit">Continue</button></div>` },
    deposit:{ title:'Deposit page', url:'🔒 <span data-f="platform">quantumedge-ai.io</span>/sg/activate',
      html:`<div class="qe"><div class="logo">QuantumEdge AI</div><h2>Activate your account</h2><p style="color:#666;margin:0">Minimum starting deposit: <b>S$350</b></p>
<div class="mgr"><i aria-hidden="true">C</i><div><b>Chloe · your account manager</b><br>Hi! Most of my clients double their first deposit within a week 📈 I'll guide you after you activate.</div></div>
<label>Card number<input data-kind="card" inputmode="numeric" autocomplete="off"></label><label>Expiry (MM/YY)<input data-kind="card" inputmode="numeric" autocomplete="off"></label>
<button class="pbtn" type="button" data-go="PAY">Deposit S$350</button></div>` }
  } }
];
