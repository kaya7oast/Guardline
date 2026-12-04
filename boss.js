/* Boss levels: a fake website shown inside Guardline, in a pretend browser frame. A new one each week.
   Safety rules: fictional brand only, never a real company's name, logo, colours or layout. Every field is fake:
   nothing typed is sent or stored, and typing into a password, card or OTP field ends the level with a lesson.
   Levels are never hosted as standalone pages. A reviewer can build a level from the tactics (not the branding)
   of a confirmed, consented scam report; set real:true to show "Inspired by a real report".

   act: which of the four actions it trains. kind: scam type for the field guide.
   site: the header, nav and footer shown on every page. Any part with flag:'reason' is a red flag to tap.
   pages: each has a layout ('stack', 'split' for two columns, 'narrow' for a centred card) and blocks.
   Block types: promo, hero, grid (product cards), badge, crumbs, title, rating, price, stock, gallery, text,
                reviews, field (kind: text | password | card | otp), pay (payment options), summary, btn (go: page id or PAY).
   In 'split' layouts, col:'right' puts a block in the right column. */
window.BOSS = [
{ id:'shopnova', name:'ShopNova (training)', real:false, act:1, kind:'marketplace',
  domain:'shopnova-deals.shop-sg.co',
  bar:{ lock:'A padlock only means the connection is encrypted. Scam sites have padlocks too',
        domain:'A look-alike address stitched from random words, not a shop you can check' },
  site:{ logo:'ShopNova', nav:['Deals', 'Phones', 'Audio', 'Watches', 'Home'], cart:1,
         footer:{ text:'© ShopNova. All rights reserved. Questions? Chat with us on our app.', flag:'No address, phone number or company registration anywhere, and support only by chat' } },
  tip:'Before you pay a new shop: search its name with "scam" or "reviews", look for a real address and company number, and only pay with protected methods like a card or the platform\'s checkout.',
  start:'home',
  pages:{
    home:{ title:'Home', layout:'stack', blocks:[
      { t:'promo', text:'⚡ MEGA FLASH SALE ends in 04:59 ⚡', flag:'A ticking clock is there to rush you past checking' },
      { t:'hero', title:'Up to 90% off top gadgets', text:'Today only, while stocks last. Free delivery islandwide.', cta:'Shop the sale', go:'product' },
      { t:'badge', text:'✔ 100% Verified Secure Shop', flag:'A badge a site gives itself proves nothing. Anyone can paste one in' },
      { t:'grid', items:[
        { emoji:'🎧', name:'Wireless earbuds Pro', was:'$249', now:'$19', go:'product' },
        { emoji:'⌚', name:'Smart watch S9', was:'$399', now:'$39', go:'product' },
        { emoji:'📱', name:'Phone 15 Max 256GB', was:'$1,899', now:'$189', go:'product' },
        { emoji:'🔊', name:'Mini speaker', was:'$129', now:'$12', go:'product' } ] } ] },
    product:{ title:'Product', layout:'split', blocks:[
      { t:'crumbs', text:'Home › Audio › Earbuds' },
      { t:'gallery', emoji:'🎧' },
      { t:'title', text:'Wireless earbuds Pro (2026 edition)', col:'right' },
      { t:'rating', text:'★★★★★ 4.9 · 214 reviews', col:'right' },
      { t:'price', now:'$19', was:'$249', text:'92% off', col:'right', flag:'A price this low on a new gadget usually means it doesn\'t exist' },
      { t:'stock', text:'Only 2 left! 37 people are looking at this.', col:'right' },
      { t:'btn', text:'Buy now', go:'checkout', col:'right' },
      { t:'reviews', title:'Customer reviews', flag:'Hundreds of five-star reviews, all posted today, all saying the same thing, are fake', items:[
        { who:'Ah***', when:'Today', text:'Very good product fast delivery!!' },
        { who:'Ja***', when:'Today', text:'Very good product, fast delivery. Recommend' },
        { who:'Me***', when:'Today', text:'Good product fast delivery 5 star' } ] } ] },
    checkout:{ title:'Checkout', layout:'split', blocks:[
      { t:'title', text:'Checkout' },
      { t:'field', label:'Full name', kind:'text' },
      { t:'field', label:'Email', kind:'text' },
      { t:'field', label:'Delivery address', kind:'text' },
      { t:'pay', title:'Payment', flag:'No card or protected checkout, only a transfer to a personal account: once it\'s sent, you can\'t get it back', options:[
        { label:'Bank transfer to staff account (fastest)', on:true },
        { label:'Credit / debit card: temporarily unavailable', off:true },
        { label:'Pay on delivery: not available for sale items', off:true } ] },
      { t:'summary', col:'right', lines:[['Wireless earbuds Pro', '$19.00'], ['Delivery', 'FREE'], ['Total', '$19.00']] },
      { t:'btn', text:'Continue', go:'login', col:'right' } ] },
    login:{ title:'Verify', layout:'narrow', blocks:[
      { t:'title', text:'Verify your order' },
      { t:'text', text:'For your security, sign in and confirm the one-time password (OTP) we just sent to your phone.', flag:'No shop needs a one-time password from your bank or phone. That code approves payments' },
      { t:'field', label:'Password', kind:'password' },
      { t:'field', label:'OTP (6 digits)', kind:'otp' },
      { t:'field', label:'Card number (for verification only)', kind:'card' },
      { t:'btn', text:'Pay now', go:'PAY' } ] }
  } }
];
