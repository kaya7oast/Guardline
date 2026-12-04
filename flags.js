/* Flagle message pool.
   Each day the game picks 3 of these, one per level (1 easy, 2 medium, 3 hard), the same for everyone.

   text:    the messages. A new line (\n) starts a new chat bubble.
            {{phrase|reason}} marks a red flag (2–5 per message). Add |0 to |3 to tag a flag with a different action.
            [[phrase|why it's fine]] marks a decoy: it looks alarming but is normal. Tapping it costs a life,
            and the player is told why it's fine. Plain text is tappable too, in phrase-sized chunks.
            Don't use { } [ ] or | anywhere else.
   profile: optional line under the sender's name. It can hold flags too (e.g. a brand-new account).
   act:     which of IMDA's four actions it trains (0 boundaries, 1 think before you act, 2 report, 3 support).
   kind:    scam type for the My progress field guide.
   tip:     one-line takeaway. by / real: optional credits.
   Only fictional brands, banks and domains. Never copy a real company's message. */

window.FLAGLE = [
{ id:'job', level:1, act:1, kind:'job', app:'Telegram', from:'@hr_parttime_sg',
  profile:'{{Account created 2 days ago|New accounts are cheap to make and throw away}} · last seen recently',
  text:'Hi! {{Earn $300/day|Pay that high for no skills is a classic lure}} just liking videos 😊\n{{Pay $50 to start|Real employers pay you, never the reverse}} and get your first task.\n[[Our team will verify your age first|Asking your age isn\'t a red flag by itself. Real jobs check it too]]. {{Offer ends tonight!|Deadlines rush you past thinking}}',
  tip:'Any job that asks you to pay first is a scam.' },

{ id:'parcel', level:1, act:1, kind:'phishing', app:'SMS', from:'+00 8813 0000',
  profile:'{{Not in your contacts · unknown number|Real couriers text from a registered sender name, not a random number}}',
  text:'ParcelGo: Your parcel is on hold due to an {{unpaid $1.99 delivery fee|Tiny fees are bait to get your card details}}.\n{{Pay within 12 hours|A countdown stops you from checking}} or it will be returned to sender: {{parcelgo-sg.help/pay|Not the courier\'s real site. Couriers don\'t text payment links}}\n[[Reply STOP to opt out|Normal text-message wording. It doesn\'t make a message safe or unsafe]]',
  tip:'Check a delivery in the app or site you ordered from, never through a texted link.' },

{ id:'prize', level:1, act:1, kind:'impersonation', app:'Instagram DM', from:'@starcrest.giveaway',
  profile:'{{0 posts · 31 followers|A brand\'s real page has history and followers}}',
  text:'🎉 Congrats! {{You\'ve WON a $200 GameVault gift card|You can\'t win a giveaway you never entered}} in our giveaway!\nTo claim, {{send us your login and the 6-digit code we SMS you|Nobody real asks for your password or OTP}}.\n{{Only 3 prizes left!|Fake scarcity to rush you}} [[Winners must be 13+|Age rules are normal for real giveaways too]]',
  tip:'A prize that needs your password or a code is a way to steal your account.' },

{ id:'gg', level:1, act:0, kind:'privacy', app:'Game chat', from:'xNova_Rush',
  profile:'Level 42 · {{No mutual friends|You don\'t actually know this person}}',
  text:'gg!! ur actually so good 😮\n{{which school u from?|A stranger doesn\'t need to know your school}} {{whats ur insta and real name|Personal details let strangers find you offline}}\n[[wanna play ranked again tmr?|Asking to play again is normal in games]] {{add me on a private chat app|Moving away from the game\'s moderators is a warning sign}}',
  tip:'Play together, but keep your school, real name and socials to yourself.',
  by:'@kai.builds' },

{ id:'buyer', level:2, act:1, kind:'marketplace', app:'Carousell', from:'new buyer',
  profile:'{{Joined today · no reviews|A brand-new account with no history has nothing to lose}}',
  text:'Hi, still available? I want it!\n{{I\'ll pay $20 extra for your trouble|Offering more than you asked for is bait}}, {{my driver will collect, can\'t meet|Odd collection setups avoid meeting you}}.\nI paid already, {{click this link to receive the payment|You never click a link to receive money}} and {{enter your card details to verify|Receiving money never needs your card number}}\n[[Can you send more photos of it?|Asking for photos is what real buyers do]]',
  tip:'Getting paid never needs your card details. Stay on the app\'s own chat and checkout.',
  by:'@sec4_jx', real:true },

{ id:'bank', level:2, act:1, kind:'phishing', app:'SMS', from:'SGBank (example)',
  text:'SGBank: {{Unusual login detected|Vague alarms are meant to make you panic}} on your account.\n{{Your account will be frozen in 24h|Threats and deadlines rush you}} unless you verify your identity at {{sgbank-secure-login.net|Banks don\'t send login links by SMS}}.\n[[SGBank will never ask for your PIN.|Real banks say this too, and scammers copy it to look real. On its own it\'s normal]]',
  tip:'Worried about your bank account? Call the number on the back of your card, not one in a message.' },

{ id:'mod', level:2, act:1, kind:'phishing', app:'Discord', from:'@mod_kai (server mod)',
  profile:'{{Joined this server 1 hour ago|A real mod has been in the server for a while}}',
  text:'hey 👋 im a mod here.\n{{you\'ve been reported for breaking rules|A fake mod scare to make you obey}} and {{you\'ll be banned in 1 hour|Short deadlines stop you from checking}}.\nto appeal, {{log in through our verify bot|Real mods never ask you to log in through a link}} at {{discord-verify-centre.gg|A look-alike link that steals your login}}.\n[[please read the server rules channel|Pointing you to the rules is normal mod behaviour]]',
  tip:'Moderators can see what you did. They never need your login to "verify" you.' },

{ id:'email', level:2, act:1, kind:'phishing', app:'Email', from:'StreamBox Billing',
  profile:'{{billing@streambox-help.co|The sender\'s address doesn\'t match the real company}}',
  text:'{{Dear Valued Customer|Real services usually use your name}},\nwe were unable to process your last payment. Please {{update your billing details now|Click-to-update emails steal card details}} using the button below, or {{your account will be suspended today|Deadline threats are pressure, not information}}.\n[[You can manage email preferences in Settings.|Ordinary email footer text]]',
  tip:'Open the app or type the address yourself to check your account. Don\'t use the email\'s button.' },

{ id:'trade', level:2, act:1, kind:'marketplace', app:'Game chat', from:'DragonLord_88',
  profile:'{{Account level 3 · created this week|A fresh account offering rare items is a warning sign}}',
  text:'yo wanna trade?\n{{ill give u my legendary skin for ur 2 rares|A trade that\'s too good is bait}}.\n{{u send first, ill send right after|Going first lets them vanish with your items}}.\nthe in-game trade is buggy so {{lets finish it on another app|Leaving the game\'s safe trade removes your protection}}\n[[gg on the last match btw|Friendly chat is normal]]',
  tip:'Only trade through the game\'s own trade window, where both sides lock in together.' },

{ id:'hacked', level:3, act:1, kind:'impersonation', app:'Instagram DM', from:'your friend @jas.mn_',
  profile:'Following each other · 214 mutual friends',
  text:'omg hiii sorry random but {{can u help me with something?|Hacked accounts open with a casual favour}}\n{{im sending a code to ur phone, just send it back to me|That code is your login code. Sharing it hands over your account}} 🙏\n{{its for a contest im in|A weak cover story for why they need the code}}, {{pls fast it expires in 2 min|Rushing you so you don\'t check with your friend}}\n[[also r u coming on sat?|Normal friend chat. Hackers mix it in to seem real]]',
  tip:'A friend asking for a code may not be your friend. Call them on another app first.' },

{ id:'groom', level:3, act:0, kind:'grooming', app:'Instagram DM', from:'@ry4n.x_x',
  profile:'{{No mutual friends · says he\'s 16|You can\'t check who a stranger really is}}',
  text:'ok but ur so mature for ur age honestly 🥺\n{{i feel like i can tell u anything|Fast closeness with a stranger is a grooming tactic}}.\n{{dont tell ur friends about us, they wouldnt get it|Cutting you off from friends is a warning sign}}.\n{{send me a pic just for me?|Requests for private photos lead to exploitation}} {{ill delete it right after promise|Nothing sent online is ever guaranteed deleted}}\n[[what music r u into?|Small talk on its own is normal]]',
  tip:'Someone who wants secrets and private photos from you isn\'t looking out for you. Tell someone you trust.' },

{ id:'officer', level:3, act:1, kind:'impersonation', app:'Telegram', from:'Insp. Lim · National Cyber Office (example)',
  profile:'{{Telegram account · not a government website or hotline|Officials don\'t contact you through Telegram}}',
  text:'Good afternoon.\n{{Your bank account is linked to a money-laundering case|A scary claim to make you panic}}.\nTo clear your name, {{transfer your savings to a safe account for checks|No real officer will ever ask you to move money}}.\n{{This is confidential, do not tell your parents|Secrecy cuts you off from people who would stop it}}.\n[[Please have your IC ready|Being asked to identify yourself happens in real calls too. The money and secrecy are the giveaways]]',
  tip:'Real officers never ask you to transfer money or keep a case secret. Hang up and call 1799.' },

{ id:'tickets', level:3, act:1, kind:'marketplace', app:'Carousell', from:'seller',
  profile:'{{Joined last week · 1 review|Little history for a seller of in-demand tickets}}',
  text:'Yes still have 2 tickets for Saturday!\n{{$80 each, cheaper than anyone else|Cheap tickets for a sold-out show are a top scam}}.\n{{Can only do bank transfer, not the in-app checkout|Avoiding the platform\'s buyer protection is a red flag}}.\n{{Many people asking, pay a deposit now to hold|Fake competition rushes you}}.\n[[Seats are in section B, row 12|Details like seat numbers are normal, and easy to fake]]',
  tip:'For tickets, use the official resale route or the app\'s protected checkout, never a direct transfer.' },

{ id:'mule', level:3, act:1, kind:'job', app:'Telegram', from:'@ez_cash_sg',
  profile:'{{Bio: "DM for easy money 💸"|Promising easy money is a recruiting line}}',
  text:'Want easy $500 this week?\n{{Just let us use your bank account for a few days|Lending your account makes you a money mule, and that\'s a crime}}, {{we pay you for each transfer|Being paid to move money is how mule recruiters hook you}}.\n{{Totally legal and safe, many students do it|If they need to tell you it\'s legal, it isn\'t}}.\n[[Reply if you\'re interested|A normal way to end a message]]',
  tip:'Never let anyone use your bank account or Singpass. You can be charged for what goes through it.' }
];
