/* Reportle trap pool.
   Each day the game picks 7 of these (same 7 for everyone, seeded by date).

   ans: [label shown in the reveal, seed % of players who give it, match patterns]
   Patterns: alternatives split by ";"  ·  groups that must ALL match split by "+"
             words inside a group split by "|"  ·  a word matches the start of a typed word,
             with one typo allowed on longer words. Phrases with spaces match as a phrase.
   Seed % are made-up starting values. When the live player database is on, real answer
   counts replace them as players come in. */

// ACTS (the four actions) now lives in supabase/functions/_shared/match.js
// kind: the scam type, used to group the My progress field guide (job, phishing, marketplace, impersonation, grooming, privacy, bullying, harmful content).

window.TRAPS = [
{ id:'job', kind:'job', act:1, app:'Telegram', from:'@hr_parttime_sg',
  ctx:'Hi! Part-time job, $300/day just liking TikToks 😊 Pay $50 to start. Offer ends tonight!',
  q:'Name a red flag in this job offer',
  tip:'Real employers pay you, never the other way round. "Pay to start" is the classic job-scam hook.',
  ans:[
  ['Pay to start', 34, 'pay|fee|deposit|money|50+start|upfront|first|before|join|register|entry; upfront; fee; deposit'],
  ['Too good to be true', 22, 'too good; easy money; unrealistic; 300|high|lots|much|big+pay|money|salary|income|day'],
  ['Rushing you ("ends tonight")', 14, 'urgen|rush|hurry|pressure|tonight|deadline|limited|ends; time+limit|pressure'],
  ['Message from a stranger', 9, 'stranger|unknown|random|unsolicited|out of nowhere; never applied; didnt apply'],
  ['Paid just to like videos', 7, 'like|liking+video|tiktok|post; task|tasks; simple job; no skill'],
  ['Job offer in a Telegram DM', 5, 'telegram|dm|chat|whatsapp+job|offer|recruit|hire; recruiter'],
  ['No company name or interview', 4, 'company|interview|contract|employer|website+no|without|missing|unknown|vague|never'],
  ['Emojis and a casual tone', 1, 'emoji|casual|unprofessional|informal|grammar|spelling|tone']
]},
{ id:'story', kind:'privacy', act:0, app:'Instagram', from:'your friend',
  ctx:'About to post: 17th birthday story, school uniform on, location sticker showing the café.',
  q:'Name something you should NOT put in a public post',
  tip:'Uniform + location + birthday is enough for a stranger to find someone. Post the memory, not the map.',
  ans:[
  ['Location', 30, 'location|where|geotag|gps|place|checkin; check in; live location'],
  ['School or uniform', 18, 'school|uniform|crest|badge|class'],
  ['Full name', 11, 'full name; real name; name|surname'],
  ['Birthday or age', 9, 'birthday|birthdate|dob|birth|age|born'],
  ['Home address', 8, 'address|home|house|block|unit|postal'],
  ['Phone number', 7, 'phone|number|contact|mobile|handphone'],
  ['NRIC or ID card', 4, 'nric|ic|passport|identity|id card; id'],
  ['Boarding pass or ticket barcode', 2, 'boarding|ticket|barcode|qr'],
  ['Your daily routine', 1, 'routine|schedule|timetable|usual|hangout|daily|regular|every day'],
  ['Friends\' faces without asking', 0.5,'consent|permission; friend|friends|others+face|faces|without|asking']
]},
{ id:'edits', kind:'bullying', act:2, app:'Discord', from:'#class-chat',
  ctx:'Someone in your class server keeps posting edited photos of a classmate "as a joke". People are joining in.',
  q:'Name a step you can take',
  tip:'Screenshot before you report. Once a post is removed, it\'s harder to prove it happened.',
  ans:[
  ['Report it to the platform', 28, 'report|flag'],
  ['Screenshot it as evidence', 18, 'screenshot|screencap|evidence|proof|record|capture'],
  ['Tell a teacher or trusted adult', 14, 'teacher|adult|parent|counsellor|counselor|trusted'],
  ['Don\'t share or react', 12, 'share|react|like|laugh|engage|spread|forward+dont|not|stop|never|no; ignore'],
  ['Check on the classmate', 9, 'check|support|ask|message|dm|comfort+classmate|them|her|him|victim|ok; check on'],
  ['Ask the admin to remove it', 7, 'admin|mod|moderator|owner|remove|delete|take down'],
  ['Call it out in the chat', 5, 'call out|callout|speak up|stand up|not okay|not ok|not funny|say stop'],
  ['Block the poster', 4, 'block|mute'],
  ['Contact SHECARES@SCWO', 1, 'shecares|she cares|scwo|helpline'],
  ['Escalate to the Online Safety Commission', 0.5,'osc|online safety commission|commission']
]},
{ id:'vanish', kind:'bullying', act:3, app:'WhatsApp', from:'your friend',
  ctx:'"everyone\'s laughing at that video of me. i just want to disappear"',
  q:'Name a kind or helpful thing to do',
  tip:'"I want to disappear" can mean more than embarrassment. Stay with them, ask directly if they\'re safe, and bring in help: mindline 1771, SOS 1767.',
  ans:[
  ['Say you\'re there for them', 28, 'here for you|im here|there for|got you|with you|support|not alone'],
  ['Listen and ask what happened', 16, 'listen|what happened|hear|talk'],
  ['Tell them it\'s not their fault', 11, 'fault|blame|deserve'],
  ['Help get the video taken down', 10, 'report|take down|takedown|remove|flag'],
  ['Ask if they\'re safe', 8, 'safe|okay|alright|hurt|harm|ok'],
  ['Call or meet up', 8, 'meet|call|visit|hang|come over|go over|hug|phone'],
  ['Bring in a trusted adult', 7, 'adult|teacher|parent|counsellor|counselor|tell someone'],
  ['Suggest a helpline like mindline 1771', 2, 'mindline|1771|helpline|hotline|sos|1767|professional|therapist; call|suggest|contact|try|text|ring+mindline|1771|helpline|hotline|sos|1767|counsellor|counselor']
]},
{ id:'bank', kind:'phishing', act:1, app:'SMS', from:'SGBank (example)',
  ctx:'SGBank: Your account has been suspended. Verify within 24h at sgbank-secure-login.co to restore access.',
  q:'Name a red flag',
  tip:'Since 2022, banks in Singapore have removed clickable links from SMS and email to customers. A link in a "bank" text is the giveaway.',
  ans:[
  ['A link to click', 32, 'link|url|website|site|click'],
  ['24-hour deadline', 18, 'urgen|24|deadline|rush|hurry|pressure|within; time limit'],
  ['Banks don\'t send links by SMS', 12, 'bank|banks+sms|text|link|never|dont|wouldnt|wont'],
  ['Fake-looking web address', 10, 'misspell; fake|weird|wrong|odd|strange|spoof|lookalike|secure|co+domain|url|address|website|site|link|login'],
  ['Threat to your account', 8, 'suspend|lock|block|frozen|freeze|threat|scare|close'],
  ['Asks you to log in', 8, 'login|log in|verify|password|credential|sign in|details'],
  ['Unknown sender', 4, 'sender|unknown|random+number|sender; number'],
  ['Doesn\'t use your name', 2, 'generic|dear customer|personal; name+no|not|without|doesnt|missing']
]},
{ id:'school', kind:'privacy', act:0, app:'Valorant', from:'teammate from last week',
  ctx:'"gg! whats ur insta? also which school u from, i think i know ur area"',
  q:'Name a safe way to respond',
  tip:'Gaming friends can be real friends, but school + Instagram is exactly how strangers piece together where to find you.',
  ans:[
  ['Don\'t tell them', 30, 'no; nope; private; dont|not|never|refuse|decline|wont+tell|share|say|give|answer|reveal'],
  ['Ignore it', 14, 'ignore|unread|seen|leave on read'],
  ['Block them', 12, 'block'],
  ['Change the subject', 10, 'deflect; change|switch|move+subject|topic|on'],
  ['Mute or leave the lobby', 8, 'mute|leave|quit|exit|dodge'],
  ['Report them', 8, 'report'],
  ['Tell a friend or adult', 6, 'friend|adult|parent|sibling|someone+tell|ask; tell'],
  ['Keep it to in-game chat', 4, 'in game|ingame|game chat; keep+game|chat'],
  ['Ask why they want to know', 3, 'why; reason; what for'],
  ['Give a vague answer', 2, 'vague|lie|fake|joke|general|somewhere|around|east|west|north|south']
]},
{ id:'carousell', kind:'marketplace', act:1, app:'Carousell', from:'new buyer',
  ctx:'"Can I pay through this link? Just enter your card details to receive the money 🙏"',
  q:'Name a red flag',
  tip:'You never need card details or an OTP to receive money. Stay on the platform\'s own chat and payment.',
  ans:[
  ['Card details to receive money', 30, 'card|cvv|bank details|card details'],
  ['Payment through their link', 24, 'link|url|website|site'],
  ['Moving you off the platform', 10, 'off platform; outside|leave|off|move+platform|app|carousell|chat; whatsapp|telegram'],
  ['New account, no reviews', 9, 'new|fresh|no|zero|empty+account|review|reviews|profile|rating|history'],
  ['Too eager, no questions', 7, 'eager|desperate|no question|no haggle|didnt haggle|too fast|too quick'],
  ['Fake courier or delivery excuse', 4, 'courier|delivery|shipping|deliver'],
  ['Asking for an OTP', 3, 'otp|one time|verification code|pin|code']
]},
{ id:'challenge', kind:'harmful content', act:2, app:'TikTok', from:'For You page',
  ctx:'A trending video dares viewers to try a "challenge" that could get someone seriously hurt.',
  q:'Name something you can do',
  tip:'Sharing it, even to say "this is bad", pushes it to more people. Report it and move on.',
  ans:[
  ['Report the video', 34, 'report|flag'],
  ['Don\'t share or duet it', 18, 'share|duet|stitch|repost|spread|engage|like|comment+dont|not|no|never|stop; ignore'],
  ['Tap "Not interested"', 10, 'not interested|hide|scroll|skip|swipe'],
  ['Warn your friends', 10, 'warn|alert|remind; tell+friend|friends'],
  ['Tell a parent or adult', 8, 'adult|parent|teacher|mum|mom|dad'],
  ['Block or unfollow the creator', 7, 'block|unfollow'],
  ['Don\'t try it yourself', 6, 'try|attempt|copy|do it+dont|not|never|no'],
  ['Check younger siblings haven\'t seen it', 0.5,'younger|sibling|siblings|brother|sister|cousin']
]},
{ id:'meme', kind:'bullying', act:3, app:'Group chat', from:'class group',
  ctx:'Someone posts a meme mocking a classmate\'s weight. Everyone is reacting with 😂.',
  q:'Name a kind or helpful thing to do',
  tip:'Bystanders set the tone. One person saying "not funny" often stops the pile-on.',
  ans:[
  ['Don\'t react to it', 24, 'ignore; react|laugh|like|emoji|join+dont|not|no|stop|never'],
  ['Say it\'s not okay', 20, 'not okay|not ok|not cool|uncool|not funny|enough|call out|speak up|say something|stand up; stop'],
  ['Message the classmate privately', 15, 'check on; message|dm|text|check|talk|support|reach+classmate|them|privately|private|her|him'],
  ['Ask the admin to delete it', 10, 'admin|delete|remove|take down|unsend'],
  ['Report it', 9, 'report|flag'],
  ['Change the subject', 8, 'distract; change|switch|move+subject|topic'],
  ['Tell a teacher', 8, 'teacher|adult|counsellor|counselor|parent'],
  ['Leave the group', 4, 'leave|exit|quit']
]},
{ id:'pic', kind:'grooming', act:0, app:'Snapchat', from:'someone you\'ve chatted with for weeks',
  ctx:'"send me a private pic? just for me. i\'ll delete it after, promise"',
  q:'Name a red flag in this chat',
  tip:'Nothing sent is ever really deleted: screenshots exist. If someone threatens to leak a photo, it is not your fault. SHECARES@SCWO and the Online Safety Commission can help.',
  ans:[
  ['Asking for a private photo', 28, 'photo|pic|picture|image|nude|nudes|private pic'],
  ['"I\'ll delete it after"', 16, 'delete|promise'],
  ['"Just for me" secrecy', 12, 'secret|secrecy|just for me|only me|between us|dont tell'],
  ['Never met in person', 12, 'never met|met|online only|only online|stranger|irl|real life|dont know'],
  ['Pressure or guilt', 10, 'pressure|guilt|push|insist|keep asking|manipul|persist'],
  ['Getting close too fast', 7, 'fast|quick|close|love|trust|flatter|compliment|special|weeks'],
  ['Disappearing messages', 4, 'disappear|snapchat|vanish|temporary'],
  ['Could be used for blackmail', 4, 'blackmail|sextortion|leak|threat|extort|screenshot']
]},
{ id:'voice', kind:'impersonation', act:1, app:'Phone call', from:'unknown number',
  ctx:'"Mum" is crying on the line: she needs $2,000 transferred right now. It sounds exactly like her.',
  q:'Name a way to check it\'s really her',
  tip:'AI tools can clone a voice from a short clip. Hang up and call back on the number you already have saved.',
  ans:[
  ['Call back on her usual number', 34, 'call back; callback; call|ring+her|own|usual|real|saved|known|number'],
  ['Ask something only she\'d know', 20, 'question|only she|secret|memory|private|know'],
  ['Hang up', 10, 'hang|end call|cut'],
  ['Check with another family member', 10, 'family|dad|father|sibling|brother|sister|relative|someone else'],
  ['Video call her', 8, 'video|facetime|face'],
  ['Use a family code word', 6, 'code|safeword|safe word|phrase|password'],
  ['Don\'t transfer anything yet', 7, 'transfer|pay|send|money+dont|not|never|no|wait'],
  ['Call ScamShield on 1799', 2, '1799|scamshield|scam shield|helpline|police']
]},
{ id:'vp', kind:'phishing', act:1, app:'Instagram DM', from:'@valorant.giveaway.sg',
  ctx:'"Congrats!! You won 5,000 VP 🎉 Send your Riot ID and card number for verification."',
  q:'Name a red flag',
  tip:'Game companies don\'t hand out currency through DMs, and nobody needs your card number to give you something free.',
  ans:[
  ['Asks for your card number', 30, 'card|credit|debit|cvv|bank'],
  ['A giveaway you never entered', 18, 'never entered|didnt enter|didnt join|never joined|giveaway|won|win|prize|lucky'],
  ['Not an official account', 15, 'official|unofficial|verified|impersonat|fake account|handle|username'],
  ['Too good to be true', 12, 'too good|free|5000|5 000|huge'],
  ['"Verification" excuse', 8, 'verif'],
  ['Asks for your Riot ID', 6, 'riot|riot id|account id'],
  ['Prize sent by DM', 4, 'dm|direct message|message'],
  ['Hurry to claim it', 3, 'urgen|hurry|claim|expire|now']
]},
{ id:'newacc', kind:'privacy', act:0, app:'TikTok', from:'your new account',
  ctx:'You just made a fresh TikTok account and haven\'t touched the settings yet.',
  q:'Name a privacy setting to change',
  tip:'Settings get set once and forgotten. Check them again after big app updates.',
  ans:[
  ['Make the account private', 34, 'private|privacy'],
  ['Turn off location', 14, 'location|gps|nearby'],
  ['Limit who can DM you', 12, 'dm|dms|message|messages|inbox'],
  ['Turn on 2FA', 10, '2fa|two factor|2 factor|two step|2 step|mfa|authentic'],
  ['Stop "suggest to contacts"', 8, 'suggest|contacts|sync|find me|recommend'],
  ['Limit comments, duets or tags', 8, 'comment|duet|stitch|filter|mention|tag'],
  ['Hide your following list', 5, 'following|follower|followers|liked|likes'],
  ['Keep your number off your profile', 3, 'phone|number|email|bio'],
  ['Turn off activity status', 2, 'activity|online status|status|last seen|active']
]},
{ id:'cousin', kind:'grooming', act:3, app:'Family chat', from:'your 13-year-old cousin',
  ctx:'"my new online friend says he\'s 16 but his pics look way older lol. he wants to video call, just us"',
  q:'Name something you could do',
  tip:'People who target kids often pretend to be close in age. Kids open up more when they know they won\'t get in trouble for telling.',
  ans:[
  ['Talk to your cousin about it', 30, 'talk|ask|chat|explain|warn+cousin|her|she|about; talk; warn'],
  ['Tell her parents', 22, 'parent|parents|mum|mom|dad|aunt|uncle|adult|guardian'],
  ['Help her block and report him', 15, 'block|report'],
  ['Don\'t let her call alone', 10, 'alone|supervise|with her|together; call|video+dont|not|no|stop|never'],
  ['Reverse image search his photos', 6, 'reverse|image search|google lens|lens|tineye; search+photo|pic|pics|image'],
  ['Save the chats as evidence', 6, 'screenshot|evidence|save|record|proof'],
  ['Tell her she won\'t be in trouble', 4, 'fault|blame|trouble|not angry|judge'],
  ['Contact the police', 3, 'police|999|authorities']
]}
];
