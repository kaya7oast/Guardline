/* Flagle message pool.
   Each day the game picks 3 of these, one per level (1 easy, 2 medium, 3 hard), the same for everyone.
   These are written the way real scams are: polished, polite, with real-looking reference numbers and processes.
   Each is based on a tactic described in Singapore Police Force or ScamShield advisories (2024–2026).

   text:    the messages. A new line (\n) starts a new chat bubble.
            {{phrase|reason}} marks a red flag (2–5 per message). Add |0 to |3 to tag a flag with a different action.
            [[phrase|why it's fine]] marks a decoy: it looks alarming but is normal. Tapping it costs a life,
            and the player is told why it's fine. Plain text is tappable too, in phrase-sized chunks.
            Don't use { } [ ] or | anywhere else.
   profile: optional line under the sender's name. It can hold flags and decoys too.
   act:     which of IMDA's four actions it trains (0 boundaries, 1 think before you act, 2 report, 3 support).
   kind:    scam type for the My progress field guide.
   tip:     one-line takeaway. by / real: optional credits.
   Only fictional brands, banks, people and domains. Never copy a real company's message. */

window.FLAGLE = [
/* ---------- Level 1 ---------- */
{ id:'parcel', level:1, act:1, kind:'phishing', app:'Messages', from:'+63 917 284 5531',
  profile:'{{iMessage · not in your contacts · overseas number|A courier\'s texts come from its registered name, not a random overseas number on iMessage}}',
  text:'ParcelGo: We attempted to deliver your parcel PG8821340SG today but the address details were incomplete.\nPlease update your address within 48 hours, or [[the parcel will be returned to sender|Couriers really do return parcels they can\'t deliver. On its own this is normal]]: {{parcelgo.sg-redelivery.com/u/8821|Look at the end of the address: the real site would end in parcelgo.sg, this one is sg-redelivery.com}}\n{{(Reply Y, then close and reopen this message to activate the link.)|Your phone turns off links from unknown senders. Replying "Y" switches them back on, which is exactly what the scammer wants}}',
  tip:'Even if you\'re expecting a parcel, don\'t tap links in unexpected messages. Check the delivery in the app or site you ordered from.' },

{ id:'job', level:1, act:1, kind:'job', app:'WhatsApp', from:'+65 8127 4459',
  profile:'{{Not in your contacts · Business account|A recruiter you\'ve never contacted messaging you out of nowhere is how job scams start}}',
  text:'Hi, I\'m Amanda from Talentlink Recruitment. We came across your profile on a job portal 😊\nWe\'re hiring part-time online assistants to {{help merchants boost their product ratings|"Boosting ratings" means posting fake reviews: this is the classic task-scam job}}. {{30 to 60 minutes a day, S$80 to S$250 daily, paid the same day|Big daily pay for a few minutes of easy work is the lure}}.\n[[Are you 18 or above?|Real employers check your age too. This question alone is normal]]\n{{You\'ll receive S$10 for the trial task, just to try|Scammers really do pay you a little at first. It builds trust before they ask you to deposit money}}. If you\'re keen, {{add our coordinator on Telegram: @talentlink_hr_sg|Moving you to Telegram takes you away from the app\'s scam reports and into their group}}',
  tip:'Job scams pay you a little first, then ask you to "top up" to unlock bigger earnings. A job never needs you to deposit money.' },

{ id:'prize', level:1, act:1, kind:'impersonation', app:'Instagram DM', from:'@shereen.eats.sg_',
  profile:'Shereen 🍜 Food & Travel · {{2,316 followers · follows you|The real creator has 52k followers. This copycat handle has an extra underscore and far fewer followers}}',
  text:'Hi babe!! Congrats, you\'re one of the 5 winners of my 50k followers giveaway 🎉 [[Thank you so much for supporting my page 💕|Creators do thank followers. This line is normal]]\nYou\'ve won a S$300 food delivery voucher! {{Our sponsor just needs a S$4.90 admin fee to release your prize|A prize never costs money to claim. The "small fee" is the scam}}\n{{Please PayNow it to 9284 1173 (the sponsor\'s account)|Paying a personal phone number means the money goes straight to a stranger}} {{by tonight ya, else it goes to the next winner 🙏|A deadline is there to stop you checking the real account}}',
  tip:'Check the handle letter by letter and the follower count. Real giveaways never ask winners to pay anything.' },

{ id:'gg', level:1, act:0, kind:'privacy', app:'Game chat', from:'nova.rush',
  profile:'Level 42 · {{No mutual friends · added you after one match|You don\'t actually know this person}}',
  text:'gg that clutch was insane 😮\nI\'m putting a team together for a tournament, S$500 prize pool. [[what\'s your main role?|A normal gaming question]]\n{{which school are you from? we\'re doing LAN practice in the west|Your school and area let a stranger find you offline}}\n{{can you log in on our team tracker so I can verify your rank? rankcheck-pro.gg|A "rank checker" login page is a common way to steal game accounts}}',
  tip:'Team up in the game, but keep your school, area and logins to yourself. Never sign in to a site a stranger sends you.' },

{ id:'mod', level:1, act:1, kind:'phishing', app:'Discord', from:'Mod | Kai',
  profile:'{{Not a staff member in any of your servers · account created 2 weeks ago|Real moderators have a staff role in the server. Anyone can put "Mod" in their name}}',
  text:'Hi, I\'m from the moderation team. We received a report that your account was used to share a malicious file in #general.\n{{To avoid an automatic ban, please verify ownership of your account in the next 30 minutes|A ban threat with a short deadline is there to make you act without checking}}.\n[[Please also read rule 4 in #rules|Pointing you to the rules is normal mod behaviour]]\n{{Scan this QR code with your app to verify|Scanning a login QR code logs THEM in as you. It\'s one of the most common ways Discord accounts get stolen}}',
  tip:'Moderators can see what happened. They never need you to log in or scan a code to "verify" you.' },

/* ---------- Level 2 ---------- */
{ id:'buyer', level:2, act:1, kind:'marketplace', app:'TradeHub chat', from:'jeslyn.buys',
  profile:'{{Joined 4 days ago · No reviews yet|A brand-new buyer account with no history has nothing to lose}}',
  text:'Hi, is the game console still available? I\'d like to buy it at your listed price.\n[[Could you send another photo of the screen?|Real buyers ask for more photos. Normal]]\n{{I\'m outstation this week, can I arrange a courier to collect from you? I\'ll cover delivery|You never meet, so nothing about the "payment" can be checked}}.\n{{I\'ve made payment via TradeHub Protect, you should receive an email to confirm and receive the funds|Sellers never have to do anything to "receive" payment. That email will lead to a fake bank page}} 😊\n{{May I have your email so the payment confirmation can be sent?|Asking for your email takes the conversation off the app}}',
  tip:'As a seller you never click anything to receive money. Keep the chat on the app and only trust the app\'s own domain.',
  by:'@sec4_jx', real:true },

{ id:'bank', level:2, act:1, kind:'impersonation', app:'WhatsApp', from:'SGBank Alerts',
  profile:'{{Business account · not verified|Your bank sends alerts by SMS from its registered name or in its own app, not from a chat-app account anyone can create}}',
  text:'Dear customer, a payment of S$1,284.60 to LZD*ELECTRONICS SG was attempted on [[your card ending 4417|Real alerts show the last 4 digits too, and scammers often already have them. This isn\'t the giveaway]].\nThe transaction is on hold. {{If this was not you, call our 24-hour Fraud Hotline at +65 6812 4417 now|Never use a phone number from the message. Call the number on the back of your card}}.\n{{Do not use the app to report this, as your account may be compromised|Steering you away from the real app is so you won\'t see there\'s no such transaction}}',
  tip:'If an alert worries you, open your bank\'s own app or call the number on the back of your card. Banks never transfer you to the police.' },

{ id:'email', level:2, act:1, kind:'phishing', app:'Email', from:'StreamBox',
  profile:'{{billing@streambox-account.com|The sender\'s domain isn\'t StreamBox\'s own. Brand names in front of a dash are a common trick}}',
  text:'[[Hi Wei Ling,|Using your name doesn\'t make it safe. Names often come from leaked data]]\nWe couldn\'t renew your Premium plan because the payment on your card ending 4417 was declined.\nTo keep watching without interruption, please {{update your payment details here: streambox-account.com/billing|The link goes to the same fake domain. Open the app yourself instead}}.\n{{For your security, you\'ll be asked to enter the one-time code sent to your phone|A one-time code approves a payment. Entering it on this page lets them use your card}}.\nThanks for watching, The StreamBox Team',
  tip:'When a service says your payment failed, open the app or type its address yourself. Never type an OTP into a page you reached from an email.' },

{ id:'trade', level:2, act:1, kind:'marketplace', app:'Discord', from:'wraith.trades',
  profile:'Member of: Skinmarket SG · {{joined the server yesterday|A brand-new member offering a rare item is a warning sign}}',
  text:'yo saw your post in #trading. I\'ll do my Midnight Wraith skin for your 2 rares + 10 tokens\n[[my inventory is public if you wanna check|Real traders show their inventory too. On its own this is fine]]\n{{let\'s use a middleman to be safe, my friend is a verified MM: @tradeguard_mm|A middleman picked by the other trader is often the same scammer on a second account}}\n{{you send to him first, he holds both sides|Sending first means your items are gone the moment you do}}\n{{and we do it on GameSwap site, the in-game trade window has a cooldown bug rn|Leaving the game\'s own trade window removes the protection where both sides lock in together}}',
  tip:'Only trade in the game\'s own trade window. Never send first and never use a middleman the other person chose.' },

{ id:'apk', level:2, act:1, kind:'phishing', app:'WhatsApp', from:'Ah Seng Seafood',
  profile:'[[Business account · found you through our ad|Shops do message you after you tap their ad. Normal on its own]]',
  text:'Hi! Thanks for your interest in our year-end seafood bundle, 30% off this week only 🦀\nOur WhatsApp orders are full, {{please order through our app so we can confirm your delivery slot: ahseng-seafood.app/download (Android)|An app from a download link, not the official app store, can take over your phone and banking apps}}\n{{After installing, please allow Accessibility permission so the app can fill in your address|Accessibility permission lets an app read your screen and tap for you. Malware uses it to empty bank accounts}}\nOnly a S$5 deposit by card to confirm your slot 👍',
  tip:'Only install apps from the official app store, and never give an app Accessibility permission unless you know exactly why it needs it.' },

/* ---------- Level 3 ---------- */
{ id:'hacked', level:3, act:1, kind:'impersonation', app:'WhatsApp', from:'Jas 🌸',
  profile:'[[In your contacts · 3 groups in common|It really is your friend\'s account. That\'s what makes this scam work]]',
  text:'heyy sorry to bother!! I\'m in an online dance competition and our team needs votes 🥺\n{{I\'m sending a 6-digit code to your number, can you send it back to me? it\'s for the voting system|That code is your WhatsApp login code. Sharing it hands your account to the scammer}}\n{{it\'s a new system, my whole team is doing it|"Everyone\'s doing it" is there to make it feel normal}}\n{{pls quick, voting closes in 10 min|Rushing you so you don\'t call your friend to check}}',
  tip:'Your friend\'s account may already be hacked. Never share a verification code, and turn on two-step verification in WhatsApp.' },

{ id:'groom', level:3, act:0, kind:'grooming', app:'Instagram DM', from:'ryan.k_17',
  profile:'Ryan · 17 · {{3 mutual friends|Mutual friends don\'t mean anyone actually knows him. Fake profiles add people\'s friends first}}',
  text:'honestly ur so easy to talk to, way more mature than people in my school 🥺\nmy parents are super strict too, they just don\'t get stuff\n[[what music r u into lately?|Small talk on its own is normal]]\n{{dont tell ur friends about us yet, they wouldnt get it|Asking you to keep it secret cuts you off from people who would help}}\n{{lets move to Telegram, IG keeps flagging my messages|Moving to a private app gets away from the platform\'s safety checks}}\n{{send me a pic just for me? ill send one first|"I\'ll send one first" pressures you into returning the favour. Pictures are used for blackmail}} {{ill delete it after promise|Nothing sent online is ever guaranteed deleted}}',
  tip:'Someone who wants secrets, a private app and photos from you isn\'t looking out for you. Tell someone you trust, and report the account.' },

{ id:'officer', level:3, act:1, kind:'impersonation', app:'WhatsApp', from:'Insp. Daniel Koh',
  profile:'{{ChatApp · +65 8840 2216 · profile photo: police logo|Police don\'t contact you on a chat app from a mobile number. Anyone can use a logo as their photo}}',
  text:'Good afternoon. This is Inspector Koh from the Commercial Affairs Department. Following your call with SGBank, [[I have been assigned to case CAD/2026/0412|Real cases have reference numbers too. The number isn\'t the giveaway]].\n{{Please video call me on this number. You will need to show your NRIC for verification|Officers don\'t verify you over a chat-app video call. Scammers dress up in fake uniforms for these calls}}.\n{{Your funds must be moved to a MAS safety account while we investigate. They will be returned within 3 working days|There is no "safety account". No official will ever ask you to move money}}.\n{{This case falls under the Official Secrets Act. Do not discuss it with family or bank staff|Secrecy stops the people who could save you from finding out}}.',
  tip:'Real officers never ask you to transfer money, show your NRIC on a video call, or keep a case secret. Hang up and call 1799.' },

{ id:'tickets', level:3, act:1, kind:'marketplace', app:'Telegram', from:'mel.tix',
  profile:'{{Moved here from your TradeHub chat|Moving you off the marketplace removes its buyer protection and scam warnings}}',
  text:'Hi! Still have 2 Cat 2 tickets for Saturday, [[selling at original price S$248 each|A fair price makes it believable. Price alone isn\'t the giveaway here]] since my friend can\'t go anymore\n{{Here\'s my proof of purchase 👇 (screenshot)|Screenshots of tickets and receipts are easy to fake}}\n{{The ticketing site doesn\'t allow transfers, so I\'ll send you the e-ticket PDF after payment|If transfers aren\'t allowed, resold tickets are turned away at the gate, even if they\'re real}}\n{{PayNow to 9013 5562 please, first come first served, 3 others are asking|Direct PayNow plus "others are asking" rushes you into paying a stranger}}',
  tip:'Buy tickets only from the official seller or its resale platform. Real fans get turned away at the gate with resold tickets.' },

{ id:'mule', level:3, act:1, kind:'job', app:'Telegram', from:'Darren (basketball group)',
  profile:'[[Friend of a friend · in your basketball group chat|Scammers often come through people you half-know. Being in your group doesn\'t make him safe, but it isn\'t the flag]]',
  text:'Hey bro, want to earn $300 easy this week?\nMy cousin\'s company has overseas clients and needs local bank accounts to receive payments because of forex limits.\n{{You just receive the money and transfer it out to the account I give you, keep $300|Moving money for someone else makes you a money mule. You can be charged for it}}.\n{{It\'s totally legit, a lot of NS guys do it|If they need to tell you it\'s legal and common, it isn\'t}}.\n{{Or I can buy your bank login and Singpass for $500, I\'ll handle everything|Selling or lending your bank account or Singpass is a crime, and you\'re responsible for what goes through it}}',
  tip:'Never let anyone use your bank account or Singpass, for any amount. You can be charged for what goes through it.' }
];
