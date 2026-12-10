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

/* Shared parts for the ShopNova level: header, footer and product pictures drawn as SVG (no photos of real products). */
const NV = (() => {
  const logo = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#ffc93c"/><path d="M9 23V9h3.2l7.6 9.4V9H23v14h-3.2L12.2 13.6V23z" fill="#0f4c5c"/></svg>';
  const g = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const shadow = '<ellipse cx="100" cy="176" rx="60" ry="7" fill="#000" opacity=".1"/>';
  const bud = (x, flip) => `<g transform="translate(${x} 0)${flip ? ' scale(-1 1)' : ''}"><path d="M0 36c-14 0-24 10-24 23 0 12 9 21 21 22 3 0 5 2 5 5v40c0 5 4 9 9 9s9-4 9-9V58C20 46 12 36 0 36z" fill="url(#nvw)" stroke="#c9ced6"/><ellipse cx="-6" cy="58" rx="9" ry="11" fill="#2b2f36"/><ellipse cx="-9" cy="55" rx="3" ry="4" fill="#5a606b"/></g>`;
  const pics = {
    buds:`<defs>${g('nvw', '#ffffff', '#d8dce3')}</defs>${shadow}<rect x="40" y="96" width="120" height="80" rx="36" fill="url(#nvw)" stroke="#c9ced6"/><path d="M44 124h112" stroke="#bfc5ce" stroke-width="2"/><circle cx="100" cy="150" r="3" fill="#56c271"/>${bud(78)}${bud(122, 1)}`,
    budsopen:`<defs>${g('nvw', '#ffffff', '#d8dce3')}</defs>${shadow}<path d="M40 104c0-30 22-52 60-52s60 22 60 52z" fill="url(#nvw)" stroke="#c9ced6"/><rect x="40" y="104" width="120" height="72" rx="30" fill="url(#nvw)" stroke="#c9ced6"/><ellipse cx="78" cy="112" rx="14" ry="8" fill="#2b2f36"/><ellipse cx="122" cy="112" rx="14" ry="8" fill="#2b2f36"/><circle cx="100" cy="150" r="3" fill="#56c271"/>`,
    bud1:`<defs>${g('nvw', '#ffffff', '#d8dce3')}</defs>${shadow}<g transform="translate(100 20) scale(1.25)">${bud(0).replace('translate(0 0)', '')}</g>`,
    watch:`<defs>${g('nvs', '#3a3f48', '#1d2026')}${g('nvf', '#2a7bd4', '#7a3fd6')}</defs>${shadow}<rect x="72" y="14" width="56" height="172" rx="16" fill="url(#nvs)"/><rect x="52" y="50" width="96" height="104" rx="26" fill="#111" stroke="#5a606b" stroke-width="3"/><rect x="60" y="58" width="80" height="88" rx="19" fill="url(#nvf)"/><text x="100" y="104" text-anchor="middle" font-family="Arial" font-size="24" font-weight="700" fill="#fff">10:09</text><text x="100" y="124" text-anchor="middle" font-family="Arial" font-size="10" fill="#e6e0ff">SUN 14</text><rect x="148" y="80" width="6" height="18" rx="3" fill="#5a606b"/>`,
    phone:`<defs>${g('nvp', '#cfd8e6', '#8c9bb3')}</defs>${shadow}<rect x="58" y="14" width="84" height="164" rx="16" fill="url(#nvp)" stroke="#7a879c" stroke-width="2"/><rect x="66" y="24" width="40" height="44" rx="12" fill="#6c788c" opacity=".55"/><circle cx="77" cy="36" r="8" fill="#1c1f26" stroke="#9aa6b8" stroke-width="2"/><circle cx="95" cy="36" r="8" fill="#1c1f26" stroke="#9aa6b8" stroke-width="2"/><circle cx="77" cy="56" r="8" fill="#1c1f26" stroke="#9aa6b8" stroke-width="2"/><circle cx="95" cy="56" r="3" fill="#f5f1d0"/><text x="100" y="150" text-anchor="middle" font-family="Arial" font-size="11" font-weight="700" fill="#5d6a80">VEYRA</text>`,
    speaker:`<defs>${g('nvk', '#ff7b54', '#c2410c')}<pattern id="nvm" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.2" fill="#000" opacity=".22"/></pattern></defs>${shadow}<rect x="42" y="58" width="116" height="116" rx="40" fill="url(#nvk)"/><rect x="42" y="58" width="116" height="116" rx="40" fill="url(#nvm)"/><rect x="74" y="62" width="52" height="10" rx="5" fill="#7c2d12" opacity=".5"/><circle cx="100" cy="116" r="14" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/><path d="M100 106v20M90 116h20" stroke="#fff" stroke-width="3" opacity=".8"/>`,
    vac:`<defs>${g('nvv', '#f4f5f7', '#c9ced6')}</defs>${shadow}<ellipse cx="100" cy="118" rx="80" ry="58" fill="url(#nvv)" stroke="#b5bcc7" stroke-width="2"/><ellipse cx="100" cy="108" rx="66" ry="44" fill="#fff" stroke="#d5dae1"/><circle cx="100" cy="94" r="16" fill="#2b2f36"/><circle cx="100" cy="94" r="6" fill="#4a5361"/><rect x="88" y="124" width="24" height="5" rx="2.5" fill="#56c271"/>`
  };
  const img = (k, big) => `<svg viewBox="0 0 200 200" ${big ? '' : 'aria-hidden="true"'} role="img" aria-label="Product photo">${big ? '' : '<rect width="200" height="200" fill="#f7f7f8"/>'}${pics[k]}</svg>`;
  const top = `<div class="nv-ut" data-safe><span>Free delivery on orders above S$40 · 15-day free returns</span><span><span>Download the app</span><span>Help centre</span><span>Track my order</span><span>EN | 中文</span></span></div>
<div class="nv-hd"><span class="nv-logo">${logo}ShopNova</span><span class="nv-loc" data-safe>Deliver to<b>📍 Singapore</b></span>
<div class="nv-srch" data-safe><span>All ▾</span><input aria-label="Search ShopNova" placeholder="Search for earbuds, phones, vacuums…" data-kind="text"><i aria-hidden="true">🔍</i></div>
<div class="nv-ic" data-safe><span class="nv-hide">Hello, sign in<b>Account ▾</b></span><span class="nv-hide">Returns<b>&amp; Orders</b></span><span class="nv-cartn" aria-label="Cart, 1 item">🛒<em>1</em></span></div></div>
<div class="nv-nav" data-safe><span>☰ All categories</span><span class="nv-hot">12.12 Sale</span><span>Phones &amp; Tablets</span><span>Audio</span><span>Wearables</span><span>Home Appliances</span><span>Gaming</span><span>Official Stores</span></div>`;
  const foot = `<div class="nv-ft"><div class="nv-ftc">
<div data-safe><b>Customer service</b><span>Help centre</span><span>How to buy</span><span>Shipping &amp; delivery</span><span>Returns &amp; refunds</span></div>
<div data-safe><b>About ShopNova</b><span>About us</span><span>Careers</span><span>ShopNova Official Stores</span><span>Privacy policy</span></div>
<div><b>Payment</b><span class="nv-chips" data-safe><i>VISA</i><i>Mastercard</i><i>AMEX</i><i>PayNow</i><i>Pay later</i></span><b style="margin-top:10px">Delivery partners</b><span class="nv-chips" data-safe><i>NinjaGo</i><i>ParcelGo</i><i>QuickShip</i></span></div>
<div><b>Contact us</b><span data-f="contact">Customer service via WhatsApp only: +60 11-5521 8890 (10am to 7pm)</span></div>
</div><div class="nv-ftb" data-safe><span>© 2026 ShopNova Pte. Ltd. All rights reserved. www.shopnova.sg</span><span>Singapore · Malaysia · Philippines</span></div></div>`;
  return {logo, img, top, foot};
})();

window.BOSS = [

/* ---------------------------------------------------------------- 1. Fake online shop (social-media ad) */
{ id:'shopnova', name:'ShopNova 12.12 sale', surface:'Copycat online shop from a social media ad', frame:'browser', act:1, kind:'marketplace',
  source:{ text:'SPF advisory on phishing scams through fake social media ads for discounted items (Sep 2024)', url:'https://www.police.gov.sg/media-hub/news/2024/09/20240930_police_advisory_on_phishing_scams' },
  tip:'Before you pay a shop you found through an ad: type the shop\'s address yourself instead of tapping the ad, look up how long the seller has existed, and read the whole OTP message (the amount and the merchant) before you type it.',
  flags:{
    domain:'The address is shopnova-sg.shop, a copycat of the real shop. The page even copies the real shop\'s name in its footer. Ads often lead to look-alike domains with a dash and a cheap ending like .shop',
    contact:'A big shop that only offers WhatsApp support, on a Malaysian (+60) number, has no real customer service you can hold to account',
    price:'89% off this year\'s top earbuds. Every other deal on the page is 10 to 25% off. One "too good" item is the bait that gets you to checkout',
    joined:'An "official store" that joined 16 days ago, with 48k followers and 5.6k sales, doesn\'t add up. The numbers are typed in, not earned',
    reviews:'Over 99% five-star, all written on the same two days, all saying the same thing in slightly different words. Bought reviews look exactly like this',
    processor:'The payment goes to NVX Global Trading Ltd in Hong Kong, not to ShopNova. Your card is being charged by someone else',
    returns:'The home page promised 15-day free returns. The small print at checkout quietly says sale items can\'t be returned',
    otpamt:'The OTP message is for USD 1,249.00 to NVXGLOBAL*HK, not S$34.90 to ShopNova. Always read the amount and the merchant in the OTP message: this code would approve a much bigger payment'
  },
  start:'home',
  css:`
.lv-shopnova{--nv:#0f4c5c;--nv2:#0a3843;--ac:#ffc93c;--sale:#e5383b;--ff:-apple-system,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;font:14px/1.45 var(--ff);color:#222;background:#f3f4f6}
.lv-shopnova *{box-sizing:border-box}
.lv-shopnova h2,.lv-shopnova h3,.lv-shopnova .nv-h1,.lv-shopnova .nv-h2{font-family:var(--ff);letter-spacing:normal;font-weight:700}
.lv-shopnova .nv-ut{display:flex;justify-content:space-between;gap:10px;background:var(--nv2);color:#cfe3e8;font-size:12px;padding:5px 18px}.lv-shopnova .nv-ut span+span{margin-left:14px}
.lv-shopnova .nv-hd{display:flex;align-items:center;gap:16px;background:var(--nv);color:#fff;padding:12px 18px}
.lv-shopnova .nv-logo{display:flex;align-items:center;gap:7px;font:800 23px/1 -apple-system,'Segoe UI',Roboto,sans-serif;letter-spacing:-.03em;white-space:nowrap}.lv-shopnova .nv-logo svg{width:28px;height:28px}
.lv-shopnova .nv-loc{font-size:11px;line-height:1.2;color:#cfe3e8;white-space:nowrap}.lv-shopnova .nv-loc b{display:block;color:#fff;font-size:13px}
.lv-shopnova .nv-srch{flex:1;display:flex;min-width:0;border-radius:6px;overflow:hidden;background:#fff}
.lv-shopnova .nv-srch span{background:#e9ecef;color:#333;font-size:12px;padding:0 10px;display:flex;align-items:center;white-space:nowrap}
.lv-shopnova .nv-srch input{flex:1;min-width:0;border:0!important;border-radius:0!important;padding:9px 10px!important;margin:0!important;font:14px var(--ff);background:#fff}
.lv-shopnova .nv-srch i{width:44px;background:var(--ac);display:grid;place-items:center;font-style:normal}
.lv-shopnova .nv-ic{display:flex;gap:16px;align-items:center;font-size:11px;line-height:1.2;white-space:nowrap}.lv-shopnova .nv-ic b{display:block;font-size:13px}
.lv-shopnova .nv-cartn{position:relative;font-size:22px}.lv-shopnova .nv-cartn em{position:absolute;top:-4px;right:-8px;background:var(--ac);color:#222;font:800 11px/16px sans-serif;font-style:normal;min-width:16px;text-align:center;border-radius:8px}
.lv-shopnova .nv-nav{display:flex;gap:20px;background:#fff;padding:9px 18px;font-size:13px;font-weight:600;border-bottom:1px solid #e5e7eb;white-space:nowrap;overflow:hidden}.lv-shopnova .nv-nav span,.lv-shopnova .nv-sw i,.lv-shopnova .nv-rt span{flex:none;white-space:nowrap}.lv-shopnova .nv-nav .nv-hot{color:var(--sale)}
.lv-shopnova .nv-wrap{padding:14px 18px}
.lv-shopnova .nv-heroes{display:grid;grid-template-columns:2.1fr 1fr;gap:10px}
.lv-shopnova .nv-hero{position:relative;display:flex;align-items:center;justify-content:space-between;gap:10px;border-radius:8px;overflow:hidden;background:linear-gradient(110deg,#0f4c5c 0%,#1a7a8c 55%,#7fd1c7 100%);color:#fff;padding:22px 26px;min-height:200px}
.lv-shopnova .nv-hero small{font-weight:700;letter-spacing:.12em;color:var(--ac)}
.lv-shopnova .nv-hero h2{font:800 30px/1.08 -apple-system,'Segoe UI',Roboto,sans-serif;margin:6px 0 8px;letter-spacing:-.02em}
.lv-shopnova .nv-hero p{margin:0 0 14px;opacity:.9}
.lv-shopnova .nv-hero svg{width:190px;height:170px;flex:none}
.lv-shopnova .nv-dots{position:absolute;bottom:10px;right:26px;display:flex;gap:5px}.lv-shopnova .nv-dots i{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.5)}.lv-shopnova .nv-dots i:first-child{width:18px;border-radius:4px;background:#fff}
.lv-shopnova .nv-side{display:grid;gap:10px}
.lv-shopnova .nv-mini{border-radius:8px;padding:14px;display:flex;flex-direction:column;justify-content:center}
.lv-shopnova .nv-mini b{font-size:17px;line-height:1.15}.lv-shopnova .nv-mini span{font-size:12px;opacity:.85}
.lv-shopnova .nv-m1{background:#fff1c9;color:#5a4300}.lv-shopnova .nv-m2{background:#e3f1f4;color:#0f4c5c}
.lv-shopnova .nv-cta{display:inline-flex;align-items:center;justify-content:center;border:0;border-radius:6px;background:var(--ac);color:#222!important;font:700 14px var(--ff);padding:10px 20px;cursor:pointer}
.lv-shopnova .nv-vrow{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:12px 0}
.lv-shopnova .nv-vch{display:flex;align-items:center;gap:10px;background:#fff;border:1px dashed #f0a7a8;border-radius:8px;padding:8px 10px}
.lv-shopnova .nv-vch b{color:var(--sale);font-size:16px;white-space:nowrap}.lv-shopnova .nv-vch span{flex:1;font-size:12px;color:#555}
.lv-shopnova .nv-vch i{font-style:normal;background:var(--sale);color:#fff;border-radius:4px;font-size:12px;font-weight:700;padding:4px 10px}
.lv-shopnova .nv-sec{background:#fff;border-radius:8px;padding:12px 14px}
.lv-shopnova .nv-sech{display:flex;align-items:center;gap:12px;margin-bottom:10px}.lv-shopnova .nv-sech h3{margin:0;font-size:18px;color:var(--sale)}
.lv-shopnova .nv-clock{display:flex;gap:3px;align-items:center;font-weight:700}.lv-shopnova .nv-clock i{font-style:normal;background:#222;color:#fff;border-radius:3px;padding:1px 5px;font-variant-numeric:tabular-nums}
.lv-shopnova .nv-sech a{margin-left:auto;color:var(--nv);font-weight:600;font-size:13px}
.lv-shopnova .nv-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}
.lv-shopnova .nv-pc{display:flex;flex-direction:column;gap:3px;text-align:left;background:#fff;border:1px solid #eee;border-radius:6px;padding:0 0 8px;cursor:pointer;font:13px/1.35 var(--ff);color:#222;overflow:hidden;position:relative}
.lv-shopnova .nv-pc:hover{box-shadow:0 2px 12px rgba(0,0,0,.1)}
.lv-shopnova .nv-pc svg{width:100%;height:auto;aspect-ratio:1;background:#f7f7f8}
.lv-shopnova .nv-pc .nv-t{padding:0 8px;height:35px;overflow:hidden}
.lv-shopnova .nv-pc .nv-p{padding:0 8px;color:var(--sale);font-weight:700;font-size:15px}.lv-shopnova .nv-pc .nv-p s{color:#999;font-weight:400;font-size:11px;margin-left:4px}
.lv-shopnova .nv-pc .nv-bar{margin:2px 8px 0;height:14px;border-radius:7px;background:#fde2e2;position:relative;font-size:10px;color:#fff;text-align:center;line-height:14px;overflow:hidden}
.lv-shopnova .nv-pc .nv-bar span{text-shadow:0 0 3px rgba(120,0,0,.8)}.lv-shopnova .nv-pc .nv-bar b{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#ff7b54,#e5383b);border-radius:7px}.lv-shopnova .nv-pc .nv-bar span{position:relative}
.lv-shopnova .nv-off{position:absolute;top:0;right:0;background:#fff3cd;color:var(--sale);font-size:11px;font-weight:700;padding:2px 5px;border-bottom-left-radius:6px}
.lv-shopnova .nv-ft{background:#fff;border-top:3px solid var(--nv);margin-top:14px;padding:16px 18px 12px;font-size:12px;color:#555}
.lv-shopnova .nv-ftc{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.lv-shopnova .nv-ftc b{display:block;color:#222;font-size:12px;text-transform:uppercase;margin-bottom:6px;letter-spacing:.04em}.lv-shopnova .nv-ftc span{display:block;margin:3px 0}.lv-shopnova .nv-ftc .nv-chips{display:flex}
.lv-shopnova .nv-chips{display:flex;flex-wrap:wrap;gap:5px}.lv-shopnova .nv-chips i{font-style:normal;border:1px solid #ddd;border-radius:4px;padding:2px 6px;font-size:11px;font-weight:700;color:#444;background:#fafafa}
.lv-shopnova .nv-ftb{border-top:1px solid #eee;margin-top:12px;padding-top:10px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;color:#777}
.lv-shopnova .nv-crumb{font-size:12px;color:#666;margin-bottom:10px}
.lv-shopnova .nv-pdp{display:grid;grid-template-columns:1.05fr 1.25fr .8fr;gap:16px;background:#fff;border-radius:8px;padding:16px}
.lv-shopnova .nv-gal svg{width:100%;height:auto;aspect-ratio:1;background:#f7f7f8;border-radius:6px}
.lv-shopnova .nv-th{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin-top:6px}.lv-shopnova .nv-th svg{width:100%;height:auto;aspect-ratio:1;background:#f7f7f8;border:1px solid #eee;border-radius:4px}.lv-shopnova .nv-th svg:first-child{border:2px solid var(--nv)}
.lv-shopnova .nv-brand{font-size:12px;color:var(--nv);font-weight:600}
.lv-shopnova .nv-h1{font:600 19px/1.3 var(--ff);margin:4px 0 6px;color:#222}
.lv-shopnova .nv-rt{display:flex;gap:10px;font-size:13px;color:#555;align-items:center}.lv-shopnova .nv-rt .nv-st{color:#f5a623;letter-spacing:1px}
.lv-shopnova .nv-fs{display:flex;justify-content:space-between;align-items:center;background:linear-gradient(90deg,#e5383b,#ff7b54);color:#fff;font-weight:800;padding:6px 12px;border-radius:6px 6px 0 0;margin-top:12px;font-size:13px}
.lv-shopnova .nv-pb{white-space:nowrap;background:#fff6f4;padding:10px 12px;border-radius:0 0 6px 6px}
.lv-shopnova .nv-pb .nv-now{font-size:28px;font-weight:700;color:var(--sale)}.lv-shopnova .nv-pb s{color:#999;margin:0 8px}.lv-shopnova .nv-pb em{font-style:normal;background:var(--sale);color:#fff;font-size:12px;font-weight:700;border-radius:3px;padding:1px 5px}
.lv-shopnova .nv-row{display:grid;grid-template-columns:90px 1fr;gap:8px;align-items:center;margin-top:12px;font-size:13px}.lv-shopnova .nv-row>span:first-child{color:#777}
.lv-shopnova .nv-sw{display:flex;gap:6px}.lv-shopnova .nv-sw i{font-style:normal;border:1px solid #ddd;border-radius:4px;padding:4px 10px;font-size:12px}.lv-shopnova .nv-sw i:first-child{border:2px solid var(--nv);color:var(--nv);font-weight:600}
.lv-shopnova .nv-qty{display:inline-flex;border:1px solid #ddd;border-radius:4px}.lv-shopnova .nv-qty i{font-style:normal;padding:3px 11px}.lv-shopnova .nv-qty i:nth-child(2){border-left:1px solid #ddd;border-right:1px solid #ddd}
.lv-shopnova .nv-buy{display:flex;gap:8px;margin-top:16px}.lv-shopnova .nv-buy button{flex:1;min-height:44px;border-radius:6px;font:700 14px var(--ff);cursor:pointer}
.lv-shopnova .nv-b1{background:#e3f1f4;border:1px solid var(--nv);color:var(--nv)!important}.lv-shopnova .nv-b2{background:var(--nv);border:0;color:#fff!important}
.lv-shopnova .nv-gu{display:flex;gap:14px;margin-top:12px;font-size:12px;color:#555;flex-wrap:wrap}
.lv-shopnova .nv-sel{border:1px solid #eee;border-radius:8px;padding:12px;font-size:12px;align-self:start}
.lv-shopnova .nv-sel .nv-n{display:flex;gap:8px;align-items:center}.lv-shopnova .nv-sel .nv-av{width:40px;height:40px;border-radius:50%;background:#111;display:grid;place-items:center;color:#fff;font-weight:800;flex:none}
.lv-shopnova .nv-sel .nv-n b{display:block;font-size:13px}.lv-shopnova .nv-mall{background:var(--sale);color:#fff;font-size:10px;font-weight:700;border-radius:3px;padding:0 4px}
.lv-shopnova .nv-sel dl{display:grid;grid-template-columns:1fr auto;gap:5px 8px;margin:10px 0}.lv-shopnova .nv-sel dt{color:#777}.lv-shopnova .nv-sel dd{margin:0;font-weight:600;text-align:right}
.lv-shopnova .nv-sel .nv-bt{display:flex;gap:6px}.lv-shopnova .nv-sel .nv-bt i{flex:1;font-style:normal;text-align:center;border:1px solid #ccc;border-radius:4px;padding:5px 0;font-weight:600}
.lv-shopnova .nv-del{margin-top:10px;border-top:1px solid #eee;padding-top:10px;color:#555;line-height:1.6}
.lv-shopnova .nv-rv{background:#fff;border-radius:8px;padding:16px;margin-top:12px}.lv-shopnova .nv-rv h3{margin:0 0 10px;font-size:16px}
.lv-shopnova .nv-rvs{display:grid;grid-template-columns:170px 1fr;gap:20px;align-items:center;background:#fff8f0;border:1px solid #fde7cf;border-radius:6px;padding:12px 16px}
.lv-shopnova .nv-big{font-size:30px;font-weight:700;color:var(--sale)}.lv-shopnova .nv-big small{font-size:14px;color:#555;font-weight:400}
.lv-shopnova .nv-bars div{display:grid;grid-template-columns:28px 1fr 46px;gap:8px;align-items:center;font-size:12px;color:#555}.lv-shopnova .nv-bars i{height:7px;border-radius:4px;background:#eee;position:relative;overflow:hidden}.lv-shopnova .nv-bars i b{position:absolute;inset:0 auto 0 0;background:#f5a623}
.lv-shopnova .nv-rvi{display:grid;grid-template-columns:34px 1fr;gap:10px;padding:12px 0;border-bottom:1px solid #f0f0f0;font-size:13px}.lv-shopnova .nv-rvi .nv-av{width:34px;height:34px;border-radius:50%;background:#d7dde3;display:grid;place-items:center;font-weight:700;color:#555}
.lv-shopnova .nv-rvi .nv-st{color:#f5a623;font-size:12px}.lv-shopnova .nv-rvi small{display:block;color:#888;font-size:11px}.lv-shopnova .nv-rvi p{margin:5px 0 0}
.lv-shopnova .nv-co{display:grid;grid-template-columns:1.6fr 1fr;gap:14px}
.lv-shopnova .nv-chd{display:flex;align-items:center;gap:14px;background:#fff;padding:12px 18px;border-bottom:1px solid #e5e7eb}.lv-shopnova .nv-chd .nv-logo{color:var(--nv)}.lv-shopnova .nv-chd .nv-logo svg{background:var(--nv);border-radius:6px}
.lv-shopnova .nv-steps{display:flex;gap:6px;align-items:center;margin-left:auto;font-size:12px;color:#888}.lv-shopnova .nv-steps b{color:var(--nv)}
.lv-shopnova .nv-box{background:#fff;border-radius:8px;padding:14px 16px;margin-bottom:12px}.lv-shopnova .nv-box h3{margin:0 0 10px;font-size:15px}
.lv-shopnova .nv-f2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.lv-shopnova label{display:block;font-size:12px;color:#555;margin:0}
.lv-shopnova .nv-box input{display:block;width:100%;border:1px solid #d5d9de!important;border-radius:4px!important;padding:8px 10px!important;margin:4px 0 0!important;font:14px var(--ff)!important;background:#fff;color:#222}
.lv-shopnova .nv-opt{display:flex;align-items:center;gap:10px;border:1px solid #ddd;border-radius:6px;padding:10px 12px;margin-bottom:8px;font-size:13px}.lv-shopnova .nv-opt.nv-on{border:2px solid var(--nv);background:#f3fafb}
.lv-shopnova .nv-opt .nv-r{width:16px;height:16px;border-radius:50%;border:2px solid #bbb;flex:none}.lv-shopnova .nv-opt.nv-on .nv-r{border:5px solid var(--nv)}
.lv-shopnova .nv-opt span{flex:1}.lv-shopnova .nv-opt.nv-dis{color:#aaa}
.lv-shopnova .nv-sum{background:#fff;border-radius:8px;padding:14px 16px;align-self:start}.lv-shopnova .nv-sum h3{margin:0 0 10px;font-size:15px}
.lv-shopnova .nv-it{display:grid;grid-template-columns:54px 1fr auto;gap:10px;align-items:center;font-size:12px;padding-bottom:10px;border-bottom:1px solid #eee}.lv-shopnova .nv-it svg{width:54px;height:54px;background:#f7f7f8;border-radius:4px}
.lv-shopnova .nv-ln{display:flex;justify-content:space-between;font-size:13px;padding:5px 0}.lv-shopnova .nv-ln.nv-tot{font-weight:700;font-size:16px;border-top:1px solid #eee;margin-top:4px;padding-top:9px}.lv-shopnova .nv-ln.nv-tot span:last-child{color:var(--sale)}
.lv-shopnova .nv-place{width:100%;min-height:46px;border:0;border-radius:6px;background:var(--nv);color:#fff!important;font:700 15px var(--ff);margin-top:12px;cursor:pointer}
.lv-shopnova .nv-small{font-size:11px;color:#888;margin-top:10px;line-height:1.5}
.lv-shopnova .nv-dim{position:relative;min-height:560px;background:#9aa0a6}
.lv-shopnova .nv-sms{position:absolute;top:12px;right:14px;width:330px;background:rgba(250,250,252,.97);border-radius:14px;box-shadow:0 8px 28px rgba(0,0,0,.25);padding:10px 12px;font-size:12.5px;z-index:2}
.lv-shopnova .nv-sms small{display:flex;justify-content:space-between;color:#777;font-size:11px;margin-bottom:3px}.lv-shopnova .nv-sms small b{color:#333}
.lv-shopnova .nv-acs{position:absolute;top:70px;left:50%;transform:translateX(-50%);width:400px;background:#fff;border-radius:6px;box-shadow:0 12px 40px rgba(0,0,0,.35);overflow:hidden}
.lv-shopnova .nv-acsh{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-bottom:1px solid #eee}.lv-shopnova .nv-acsh b{color:#c8102e;font-size:18px;letter-spacing:-.02em}.lv-shopnova .nv-acsh span{font-size:11px;font-weight:700;color:#1a3a6b;border:1px solid #1a3a6b;border-radius:3px;padding:1px 5px}
.lv-shopnova .nv-acsb{padding:16px}.lv-shopnova .nv-acsb .nv-h2{font-size:17px;margin:0 0 6px}.lv-shopnova .nv-acsb p{margin:0 0 12px;font-size:13px;color:#444}
.lv-shopnova .nv-acsb dl{display:grid;grid-template-columns:110px 1fr;gap:6px;font-size:13px;margin:0 0 14px}.lv-shopnova .nv-acsb dt{color:#777}.lv-shopnova .nv-acsb dd{margin:0;font-weight:600}
.lv-shopnova .nv-acsb input{width:100%;border:1px solid #bbb!important;border-radius:4px!important;padding:9px!important;font:18px monospace!important;letter-spacing:.3em;margin:4px 0 0!important}
.lv-shopnova .nv-acsb .nv-place{background:#c8102e}
.lv-shopnova .nv-acsf{display:flex;justify-content:space-between;font-size:12px;color:#1a5fb4;padding:0 16px 14px}
@media(max-width:860px){.lv-shopnova .nv-grid{grid-template-columns:repeat(3,1fr)}.lv-shopnova .nv-pdp{grid-template-columns:1fr 1fr}.lv-shopnova .nv-sel{grid-column:1/-1}.lv-shopnova .nv-heroes,.lv-shopnova .nv-co{grid-template-columns:1fr}.lv-shopnova .nv-ic .nv-hide,.lv-shopnova .nv-loc{display:none}}`,
  pages:{
    home:{ title:'Home page', url:'<span class="nv-lock">🔒</span> <span data-f="domain">shopnova-sg.shop</span>/sale/12-12?utm_source=ad',
      html:`${NV.top}
<div class="nv-wrap">
  <div class="nv-heroes">
    <div class="nv-hero"><div><small>12.12 YEAR-END SALE</small><h2>Top audio brands,<br>up to 70% off</h2><p>Plus an extra S$5 off with code NOVA1212</p><button class="nv-cta" type="button" data-go="product">Shop audio deals</button></div>${NV.img('buds', 'h')}<div class="nv-dots" aria-hidden="true"><i></i><i></i><i></i><i></i></div></div>
    <div class="nv-side"><div class="nv-mini nv-m1"><b>New here? S$8 off<br>your first order</b><span>Min. spend S$30 · Ends 31 Dec</span></div><div class="nv-mini nv-m2"><b>Free delivery<br>above S$40</b><span>Islandwide · 15-day free returns</span></div></div>
  </div>
  <div class="nv-vrow" data-safe>
    <div class="nv-vch"><b>S$5 off</b><span>Min. spend S$30<br>Audio &amp; wearables</span><i>Claim</i></div>
    <div class="nv-vch"><b>12% off</b><span>Capped at S$20<br>Phones &amp; tablets</span><i>Claim</i></div>
    <div class="nv-vch"><b>Free ship</b><span>No min. spend<br>Today only</span><i>Claim</i></div>
  </div>
  <div class="nv-sec">
    <div class="nv-sech"><h3>⚡ Flash Deals</h3><span>Ending in</span><span class="nv-clock" aria-hidden="true"><i>02</i>:<i>14</i>:<i>37</i></span><a data-safe>See all ›</a></div>
    <div class="nv-grid">
      <button class="nv-pc" type="button" data-go="product">${NV.img('buds')}<span class="nv-off">-89%</span><span class="nv-t">Auralis Buds Pro 3 Wireless Earbuds, Adaptive ANC, 40h battery</span><span class="nv-p">S$39.90<s>S$349.00</s></span><span class="nv-bar"><b style="width:86%"></b><span>86% sold</span></span></button>
      <button class="nv-pc" type="button" data-go="product">${NV.img('watch')}<span class="nv-off">-18%</span><span class="nv-t">Kairo Watch 4 GPS 44mm Smartwatch, AMOLED display</span><span class="nv-p">S$245.00<s>S$299.00</s></span><span class="nv-bar"><b style="width:52%"></b><span>52% sold</span></span></button>
      <button class="nv-pc" type="button" data-go="product">${NV.img('phone')}<span class="nv-off">-12%</span><span class="nv-t">Veyra X12 5G 256GB, 50MP camera (local set, 2-year warranty)</span><span class="nv-p">S$879.00<s>S$999.00</s></span><span class="nv-bar"><b style="width:31%"></b><span>31% sold</span></span></button>
      <button class="nv-pc" type="button" data-go="product">${NV.img('speaker')}<span class="nv-off">-25%</span><span class="nv-t">Boomlet Go Portable Bluetooth Speaker, waterproof IP67</span><span class="nv-p">S$89.00<s>S$119.00</s></span><span class="nv-bar"><b style="width:64%"></b><span>64% sold</span></span></button>
      <button class="nv-pc" type="button" data-go="product">${NV.img('vac')}<span class="nv-off">-21%</span><span class="nv-t">Tidy R5 Robot Vacuum &amp; Mop, LiDAR navigation</span><span class="nv-p">S$389.00<s>S$499.00</s></span><span class="nv-bar"><b style="width:44%"></b><span>44% sold</span></span></button>
    </div>
  </div>
</div>
${NV.foot}` },
    product:{ title:'Product page', url:'<span class="nv-lock">🔒</span> <span data-f="domain">shopnova-sg.shop</span>/auralis-buds-pro-3-i.48821907',
      html:`${NV.top}
<div class="nv-wrap"><div class="nv-crumb">ShopNova › Audio › Earbuds › Auralis Buds Pro 3 Wireless Earbuds</div>
<div class="nv-pdp">
  <div class="nv-gal">${NV.img('buds')}<div class="nv-th" aria-hidden="true">${NV.img('buds')}${NV.img('budsopen')}${NV.img('bud1')}${NV.img('buds')}${NV.img('budsopen')}</div></div>
  <div>
    <div class="nv-brand">Auralis · Official Store</div>
    <div class="nv-h1">Auralis Buds Pro 3 Wireless Earbuds, Adaptive Noise Cancelling, 40h Battery, IPX4, 2026 Model</div>
    <div class="nv-rt"><span class="nv-st">★★★★★</span><b>4.9</b><span>2,184 ratings</span><span>|</span><span>5.6k sold</span></div>
    <div class="nv-fs"><span>⚡ FLASH SALE</span><span>ENDS IN 00:42:18</span></div>
    <div class="nv-pb"><span data-f="price"><span class="nv-now">S$39.90</span><s>S$349.00</s><em>89% OFF</em></span></div>
    <div class="nv-row"><span>Vouchers</span><span class="nv-sw" data-safe><i>S$5 off</i><i>Free shipping</i></span></div>
    <div class="nv-row"><span>Colour</span><span class="nv-sw" data-safe><i>Midnight</i><i>Pearl white</i><i>Sage</i></span></div>
    <div class="nv-row"><span>Quantity</span><span data-safe><span class="nv-qty"><i>−</i><i>1</i><i>+</i></span> <small style="color:#777">87 pieces available</small></span></div>
    <div class="nv-buy"><button class="nv-b1" type="button" data-go="checkout">🛒 Add to cart</button><button class="nv-b2" type="button" data-go="checkout">Buy now</button></div>
    <div class="nv-gu" data-safe><span>✓ 15-day free returns</span><span>✓ 100% authentic</span><span>✓ Secure payment</span></div>
  </div>
  <div class="nv-sel">
    <div class="nv-n"><div class="nv-av" aria-hidden="true">A</div><div><b>Auralis Official Store</b><span class="nv-mall">OFFICIAL</span></div></div>
    <dl><dt>Ratings</dt><dd>4.9 / 5</dd><dt>Followers</dt><dd>48.2k</dd><dt>Response rate</dt><dd>99%</dd><dt>Joined</dt><dd data-f="joined">16 days ago</dd></dl>
    <div class="nv-bt" data-safe><i>Chat now</i><i>View shop</i></div>
    <div class="nv-del">🚚 <b>Standard delivery</b><br>Receive by 18–22 Dec<br>Ships from Overseas<br>↩ 15-day free returns</div>
  </div>
</div>
<div class="nv-rv"><h3>Product ratings</h3>
  <div class="nv-rvs"><div class="nv-big">4.9 <small>out of 5</small><div style="color:#f5a623;font-size:16px">★★★★★</div></div>
  <div class="nv-bars" aria-hidden="true"><div>5★<i><b style="width:99%"></b></i>2,171</div><div>4★<i><b style="width:1%"></b></i>9</div><div>3★<i><b style="width:0"></b></i>3</div><div>2★<i><b style="width:0"></b></i>0</div><div>1★<i><b style="width:0"></b></i>1</div></div></div>
  <div data-f="reviews">
    <div class="nv-rvi"><div class="nv-av" aria-hidden="true">j</div><div><b>j*****8</b><div class="nv-st">★★★★★</div><small>12 Dec 2026 · Variation: Midnight · Verified purchase</small><p>Item received in good condition. Sound quality is very good and noise cancelling works well. Seller very responsive. Will buy again!</p></div></div>
    <div class="nv-rvi"><div class="nv-av" aria-hidden="true">s</div><div><b>s*****n</b><div class="nv-st">★★★★★</div><small>12 Dec 2026 · Variation: Pearl white · Verified purchase</small><p>Received in good condition, sound quality very good. Noise cancelling is good. Fast delivery, seller responsive. Recommended!</p></div></div>
    <div class="nv-rvi"><div class="nv-av" aria-hidden="true">k</div><div><b>k*****a</b><div class="nv-st">★★★★★</div><small>11 Dec 2026 · Variation: Midnight · Verified purchase</small><p>Good condition when received. Very good sound quality and the noise cancelling works well. Will buy again from this seller.</p></div></div>
  </div>
</div></div>
${NV.foot}` },
    checkout:{ title:'Checkout', url:'<span class="nv-lock">🔒</span> <span data-f="domain">shopnova-sg.shop</span>/checkout?step=payment',
      html:`<div class="nv-chd"><span class="nv-logo">${NV.logo}ShopNova</span><span style="color:#888">|</span><b>Checkout</b><span class="nv-steps" data-safe><b>✓ Cart</b> — <b>✓ Delivery</b> — <b>Payment</b> — Done</span></div>
<div class="nv-wrap"><div class="nv-co"><div>
  <div class="nv-box"><h3>Delivery address</h3><div class="nv-f2"><label>Full name<input data-kind="text" autocomplete="off"></label><label>Mobile number<input data-kind="text" autocomplete="off" placeholder="+65"></label><label>Postal code<input data-kind="text" autocomplete="off"></label><label>Unit number<input data-kind="text" autocomplete="off" placeholder="#"></label></div></div>
  <div class="nv-box"><h3>Payment method</h3>
    <div class="nv-opt nv-on" data-safe><i class="nv-r"></i><span><b>Credit / debit card</b></span><span class="nv-chips"><i>VISA</i><i>MC</i><i>AMEX</i></span></div>
    <div class="nv-f2" style="margin:2px 0 12px"><label style="grid-column:1/-1">Card number<input data-kind="card" inputmode="numeric" autocomplete="off" placeholder="1234 5678 9012 3456"></label><label>Expiry (MM/YY)<input data-kind="card" autocomplete="off"></label><label>CVV<input data-kind="card" inputmode="numeric" autocomplete="off"></label></div>
    <div class="nv-opt nv-dis" data-safe><i class="nv-r"></i><span>PayNow QR</span><small>Unavailable during 12.12</small></div>
    <div class="nv-opt nv-dis" data-safe><i class="nv-r"></i><span>Pay later in 3 instalments</span><small>Unavailable for sale items</small></div>
  </div></div>
  <div class="nv-sum"><h3>Order summary</h3>
    <div class="nv-it">${NV.img('buds')}<span>Auralis Buds Pro 3 Wireless Earbuds<br><small style="color:#888">Midnight · Qty 1</small></span><b>S$39.90</b></div>
    <div class="nv-ln"><span>Subtotal</span><span>S$39.90</span></div><div class="nv-ln"><span>Voucher NOVA1212</span><span style="color:#2b8a3e">−S$5.00</span></div><div class="nv-ln"><span>Delivery</span><span>FREE</span></div>
    <div class="nv-ln nv-tot"><span>Total</span><span>S$34.90</span></div>
    <button class="nv-place" type="button" data-go="verify">Place order · S$34.90</button>
    <p class="nv-small">By placing your order you agree to our Terms of Sale. <span data-f="processor">Payments are processed securely by NVX Global Trading Ltd, Hong Kong.</span> <span data-f="returns">12.12 clearance items are final sale and are not eligible for return or refund.</span></p>
  </div></div></div>` },
    verify:{ title:'Payment check', url:'<span class="nv-lock">🔒</span> <span data-f="domain">shopnova-sg.shop</span>/checkout/3ds?order=SN1212-77401',
      html:`<div class="nv-dim">
  <div class="nv-sms" role="status"><small><b>💬 MESSAGES</b><span>now</span></small><span data-f="otpamt">SGBank: Your OTP is 584213 to authorise a payment of USD 1,249.00 at NVXGLOBAL*HK on card ending 4417.</span> Do not share this OTP with anyone.</div>
  <div class="nv-acs">
    <div class="nv-acsh"><b>SGBank</b><span>SECURE PAY</span></div>
    <div class="nv-acsb"><div class="nv-h2">Verify your purchase</div><p>To keep your card safe, enter the one-time password (OTP) sent to your registered mobile number +65 9•••• ••21.</p>
      <dl><dt>Merchant</dt><dd>ShopNova</dd><dt>Amount</dt><dd>SGD 34.90</dd><dt>Date</dt><dd>14 Dec 2026</dd></dl>
      <label>One-time password<input data-kind="otp" inputmode="numeric" autocomplete="off"></label>
      <button class="nv-place" type="button" data-go="PAY">Submit</button></div>
    <div class="nv-acsf" data-safe><span>Resend OTP (0:59)</span><span>Cancel</span></div>
  </div>
</div>` }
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
    created:'Page transparency shows the page was made on 2 December and used to be called "SG Deals Daily". A café "since 2016" with a 12-day-old page is a copycat',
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
.lv-giveaway .img{margin:10px -14px;height:180px;overflow:hidden}.lv-giveaway .img svg{display:block}
.lv-giveaway .tr{border:1px solid #e4e6eb;border-radius:8px;padding:8px 10px;margin:10px 0;font-size:13px;color:#65676b}.lv-giveaway .tr b{display:block;color:#1c1e21;font-size:14px;margin-bottom:4px}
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
<div class="img" aria-hidden="true"><svg viewBox="0 0 360 180" width="100%" height="100%" preserveAspectRatio="xMidYMid slice"><rect width="360" height="180" fill="#f3e3cc"/><rect y="128" width="360" height="52" fill="#c89f7a"/><rect x="250" y="30" width="80" height="60" rx="6" fill="#fff" opacity=".5"/><text x="290" y="58" text-anchor="middle" font-family="Georgia" font-size="13" fill="#6b3e26">KOPI KULT</text><text x="290" y="74" text-anchor="middle" font-family="Arial" font-size="9" fill="#6b3e26">10 YEARS</text><rect x="118" y="44" width="34" height="62" rx="5" fill="#6b3e26"/><rect x="122" y="60" width="26" height="22" fill="#f3e3cc"/><text x="135" y="75" text-anchor="middle" font-family="Arial" font-size="7" fill="#6b3e26">KOPI-O</text><rect x="158" y="36" width="42" height="70" rx="5" fill="#2f5d50"/><rect x="163" y="54" width="32" height="24" fill="#e9d8b4"/><text x="179" y="70" text-anchor="middle" font-family="Arial" font-size="7" fill="#2f5d50">KAYA</text><circle cx="222" cy="90" r="20" fill="#fff" stroke="#ddd"/><ellipse cx="222" cy="84" rx="14" ry="5" fill="#5a3220"/><path d="M86 100h188l-14 66H100z" fill="#b07a3e"/><path d="M92 112h176M96 128h168M99 144h162" stroke="#8a5a28" stroke-width="3"/><path d="M110 100v66M140 100v66M170 100v66M200 100v66M230 100v66M258 100v66" stroke="#8a5a28" stroke-width="2" opacity=".6"/><path d="M168 100c-6-14 4-22 12-12 8-10 18-2 12 12" fill="none" stroke="#c0392b" stroke-width="6"/></svg></div>
<div class="stats"><span>👍❤️ 214</span><span>1.9k comments · 3.4k shares</span></div><div class="acts" data-safe><span>👍 Like</span><span>💬 Comment</span><span>↗ Share</span></div>
<div data-f="comments"><div class="cm"><i></i><div><b>Aisyah R.</b>Received my hamper today, thank you Kopi Kult!! 😍</div></div>
<div class="cm"><i></i><div><b>Marcus Lee</b>Got mine too, legit 👍👍</div></div></div>
<div class="cm"><i></i><div><b>Priya</b>KOPI10 🤞</div></div>
<button class="btn2" type="button" data-go="page">View page</button></div>` },
    page:{ title:'The page',
      html:`<div class="cover" aria-hidden="true"></div><div class="pinfo"><div class="av" aria-hidden="true">KK</div><h2>Kopi Kult SG ✓</h2>
<p>Coffee shop · 2.1k followers</p><div class="tr"><b>Page transparency</b><span data-f="created">Page created · 2 December 2026<br>Name changes · 3 (previously "SG Deals Daily")</span></div><p>☕ Local kopi, done right. Since 2016.</p>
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
.lv-fakenews .vid .play{position:absolute;inset:0;display:grid;place-items:center;font-size:48px;opacity:.85;text-shadow:0 2px 8px rgba(0,0,0,.5)}.lv-fakenews .vid .bg{position:absolute;inset:0;width:100%;height:100%}.lv-fakenews .vid .lt{position:relative;background:rgba(0,0,0,.65);padding:5px 8px;border-left:4px solid #d32f2f}.lv-fakenews .vid .lt b{color:#ffcc00;margin-right:6px}.lv-fakenews .vid{overflow:hidden}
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
<div class="vid" data-f="video"><svg class="bg" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="200" fill="#16233d"/><path d="M0 120h30v-40h18v40h14V60h22v60h16V90h20v30h24V70h14v50h30V40h20v80h22V85h18v35h30V65h22v55h26V95h20v25h30v80H0z" fill="#22355c"/><rect x="0" y="150" width="400" height="50" fill="#0f1a30"/><circle cx="200" cy="78" r="30" fill="#c9a27e"/><path d="M170 66c2-22 58-22 60 0-8-10-52-10-60 0z" fill="#1e1e1e"/><path d="M128 200c4-52 32-74 72-74s68 22 72 74z" fill="#2b2f3a"/><path d="M192 128l8 40 8-40z" fill="#7a1f2b"/><rect x="164" y="150" width="72" height="50" fill="#3a2a1d"/></svg><span class="live">● LIVE</span><span class="play" aria-hidden="true">▶</span><span class="lt"><b>EXCLUSIVE</b> Minister for Digital Development Tan Wei Ming (fictional) on QuantumEdge AI</span></div>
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
