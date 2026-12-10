"""Builds the "Real or fake?" pairs: a genuine-looking and a fake version of the same screen, from one spec,
so the two pictures and the hotspots can't drift apart. Writes img/pairs/<id>-real.svg, <id>-fake.svg and pairs.js.
Fictional brands only. Run: python scripts/make_pairs.py

Element keys: k (rect | text | circle | flagbox), x, y, w, h, r, fill, stroke, size, bold, u (underline).
A text (and its x) can differ between versions: t={'real': '...', 'fake': '...'}. only='real' / 'fake' draws an element in one version.
flag='reason' on a fake element makes it a hotspot (a difference that gives the fake away)."""
import json, html, os

W = 360
ROOT = os.path.join(os.path.dirname(__file__), '..')
FONT = 'Arial, Helvetica, sans-serif'

def text_w(s, size, bold=False):
    return len(s) * size * (0.6 if bold else 0.53)

def pick(v, side):
    return v.get(side, '') if isinstance(v, dict) else v

def draw(spec, side):
    out, flags, bottom = [], [], 0
    for el in spec['els']:
        if el.get('only') and el['only'] != side:
            continue
        k = el['k']
        if k == 'rect':
            out.append(f'<rect x="{el["x"]}" y="{el["y"]}" width="{el["w"]}" height="{el["h"]}" rx="{el.get("r", 0)}" fill="{pick(el.get("fill", "#fff"), side)}" stroke="{el.get("stroke", "none")}"/>')
            bottom = max(bottom, el['y'] + el['h'])
        elif k == 'circle':
            out.append(f'<circle cx="{el["x"]}" cy="{el["y"]}" r="{el["r"]}" fill="{pick(el.get("fill", "#ccc"), side)}"/>')
            bottom = max(bottom, el['y'] + el['r'])
        elif k == 'text':
            t = pick(el['t'], side)
            if not t:
                continue
            size, bold = el.get('size', 15), el.get('bold', False)
            deco = ' text-decoration="underline"' if el.get('u') else ''
            anchor = ' text-anchor="end"' if el.get('end') else ''
            x = pick(el['x'], side)
            out.append(f'<text x="{x}" y="{el["y"]}" font-family="{FONT}" font-size="{size}" font-weight="{"700" if bold else "400"}" fill="{pick(el.get("fill", "#101217"), side)}"{deco}{anchor}>{html.escape(t)}</text>')
            bottom = max(bottom, el['y'] + 6)
            if side == 'fake' and el.get('flag'):
                w = min(W - x + 4, text_w(t, size, bold) + 8)
                flags.append({'shape': 'rect', 'points': [x - 4, el['y'] - size - 2, round(w), size + 10], 'reason': el['flag'], 'act': el.get('act', spec['act'])})
        elif k == 'flagbox' and side == 'fake':
            flags.append({'shape': 'rect', 'points': [el['x'], el['y'], el['w'], el['h']], 'reason': el['flag'], 'act': el.get('act', spec['act'])})
    h = bottom + 14  # crop to the content: no blank space at the bottom
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {h}" width="{W}" height="{h}" role="img" aria-label="{html.escape(spec["alt"])}">'
           f'<rect width="{W}" height="{h}" fill="{spec.get("bg", "#f4f5f7")}"/>' + ''.join(out) + '</svg>\n')
    with open(os.path.join(ROOT, 'img', 'pairs', f'{spec["id"]}-{side}.svg'), 'w', encoding='utf-8') as f:
        f.write(svg)
    return flags, h

def status(bg='#ffffff', fg='#101217'):
    """Phone status bar: time, signal, battery."""
    return [{'k': 'rect', 'x': 0, 'y': 0, 'w': W, 'h': 26, 'fill': bg},
            {'k': 'text', 'x': 16, 'y': 18, 't': '9:41', 'size': 12, 'bold': True, 'fill': fg},
            {'k': 'text', 'x': 344, 'y': 18, 't': '▂▄▆ 5G  87%', 'size': 11, 'fill': fg, 'end': True}]

P = []
# Each fake is polished and believable: the same names, amounts and reference numbers as the genuine one.
# Only a few details give it away, based on what SPF and ScamShield advisories tell people to check.

# 1. Delivery text: a registered SMS sender vs an iMessage from an email address
P.append({'id': 'sms-parcel', 'app': 'Messages', 'act': 1, 'kind': 'phishing', 'alt': 'A text message about a parcel delivery',
  'tip': 'Courier texts come from their registered sender name and don\'t ask you to tap links. Even if you\'re expecting a parcel, check it in the app you ordered from.', 'els': status() + [
  {'k': 'rect', 'x': 0, 'y': 26, 'w': W, 'h': 70, 'fill': '#f7f7f8'}, {'k': 'rect', 'x': 0, 'y': 96, 'w': W, 'h': 1, 'fill': '#e1e3e8'},
  {'k': 'text', 'x': 12, 'y': 56, 't': '‹ 12', 'size': 15, 'fill': '#1f6feb'},
  {'k': 'circle', 'x': 180, 'y': 52, 'r': 16, 'fill': '#9aa1ad'},
  {'k': 'text', 'x': 174, 'y': 58, 't': {'real': 'P', 'fake': '@'}, 'size': 14, 'bold': True, 'fill': '#fff'},
  {'k': 'text', 'x': {'real': 155, 'fake': 104}, 'y': 86, 't': {'real': 'ParcelGo ›', 'fake': 'parcelgo.notice@mailbox-sg.com ›'}, 'size': 12,
   'flag': 'An iMessage from an email address. Couriers text from their registered sender name, which can\'t be faked this way'},
  {'k': 'text', 'x': {'real': 128, 'fake': 150}, 'y': 124, 't': {'real': 'Text Message · Today 9:12 AM', 'fake': 'iMessage · Today 9:12 AM'}, 'size': 11, 'fill': '#8a8f9c'},
  {'k': 'rect', 'x': 14, 'y': 136, 'w': 300, 'h': 150, 'r': 18, 'fill': '#e9e9eb'},
  {'k': 'text', 'x': 28, 'y': 162, 't': {'real': 'ParcelGo: Parcel PG8821340SG is out for', 'fake': 'ParcelGo: Parcel PG8821340SG could not'}, 'size': 13},
  {'k': 'text', 'x': 28, 'y': 182, 't': {'real': 'delivery today between 2pm and 5pm.', 'fake': 'be delivered as the address is incomplete.'}, 'size': 13},
  {'k': 'text', 'x': 28, 'y': 208, 't': {'real': 'Track it in the ParcelGo app.', 'fake': 'Update your address within 48 hrs:'}, 'size': 13,
   'flag': 'A deadline to update your details pushes you to tap before you check'},
  {'k': 'text', 'x': 28, 'y': 230, 't': {'real': 'No action is needed from you.', 'fake': 'parcelgo.sg-redelivery.com/u/8821'}, 'size': 13,
   'fill': {'real': '#101217', 'fake': '#1f6feb'}, 'u': False, 'flag': 'Read the end of the address: it\'s sg-redelivery.com, not parcelgo.sg'},
  {'k': 'text', 'x': 28, 'y': 260, 't': {'real': 'Do not reply to this message.', 'fake': '(Reply Y, then reopen this message to'}, 'size': 12, 'fill': '#5b6070',
   'flag': 'Replying "Y" turns links back on for unknown senders. That\'s why the scam asks for it'},
  {'k': 'text', 'x': 28, 'y': 278, 't': {'real': '', 'fake': 'activate the link.)'}, 'size': 12, 'fill': '#5b6070'},
  {'k': 'rect', 'x': 14, 'y': 306, 'w': 332, 'h': 38, 'r': 19, 'fill': '#fff', 'stroke': '#d6d9e0'},
  {'k': 'text', 'x': 30, 'y': 330, 't': {'real': 'Text Message', 'fake': 'iMessage'}, 'size': 13, 'fill': '#8a8f9c'}]})

# 2. Bank transaction alert email: own domain + "report in the app" vs look-alike domain + review button + hotline number
P.append({'id': 'email-bank', 'app': 'Email', 'act': 1, 'kind': 'phishing', 'alt': 'A transaction alert email from a bank',
  'tip': 'Banks don\'t put links or buttons in alerts. Check a transaction in the bank\'s own app, and only call the number on the back of your card.', 'els': status() + [
  {'k': 'rect', 'x': 0, 'y': 26, 'w': W, 'h': 44, 'fill': '#fff'},
  {'k': 'text', 'x': 14, 'y': 54, 't': '‹ Inbox (3)', 'size': 15, 'fill': '#1f6feb'},
  {'k': 'text', 'x': 346, 'y': 54, 't': '🗑   ⋯', 'size': 15, 'fill': '#5b6070', 'end': True},
  {'k': 'text', 'x': 16, 'y': 102, 't': 'Transaction alert: card ending 4417', 'size': 17, 'bold': True},
  {'k': 'circle', 'x': 34, 'y': 136, 'r': 18, 'fill': '#c8102e'},
  {'k': 'text', 'x': 27, 'y': 142, 't': 'S', 'size': 16, 'bold': True, 'fill': '#fff'},
  {'k': 'text', 'x': 62, 'y': 132, 't': 'SGBank (example)', 'size': 14, 'bold': True},
  {'k': 'text', 'x': 62, 'y': 150, 't': {'real': 'alerts@sgbank.com.sg', 'fake': 'alerts@sgbank-security.com'}, 'size': 12, 'fill': '#5b6070',
   'flag': 'The sender\'s domain is sgbank-security.com, not the bank\'s own sgbank.com.sg'},
  {'k': 'text', 'x': 62, 'y': 168, 't': 'to me · 10:44 PM', 'size': 12, 'fill': '#8a8f9c'},
  {'k': 'rect', 'x': 16, 'y': 184, 'w': 328, 'h': 4, 'fill': '#c8102e'},
  {'k': 'text', 'x': 16, 'y': 214, 't': 'Dear Wei Ling,', 'size': 14},
  {'k': 'text', 'x': 16, 'y': 240, 't': 'A payment of S$1,284.60 to LZD*ELECTRONICS SG', 'size': 14},
  {'k': 'text', 'x': 16, 'y': 260, 't': 'was made on your card ending 4417 at 10:42 PM.', 'size': 14},
  {'k': 'text', 'x': 16, 'y': 290, 't': {'real': 'If you don\'t recognise it, report it in the', 'fake': 'If you don\'t recognise it, review it within'}, 'size': 14,
   'flag': 'A 12-hour window is pressure. Real alerts tell you to use the app, with no deadline'},
  {'k': 'text', 'x': 16, 'y': 310, 't': {'real': 'SGBank app under Cards > Report.', 'fake': '12 hours to avoid further charges:'}, 'size': 14},
  {'k': 'rect', 'x': 16, 'y': 326, 'w': 190, 'h': 40, 'r': 6, 'fill': '#c8102e', 'only': 'fake'},
  {'k': 'text', 'x': 40, 'y': 351, 't': 'Review transaction', 'size': 14, 'bold': True, 'fill': '#fff', 'only': 'fake'},
  {'k': 'flagbox', 'x': 12, 'y': 322, 'w': 198, 'h': 48, 'flag': 'Banks don\'t put buttons or links in alerts. This one leads to a fake login page'},
  {'k': 'rect', 'x': 16, 'y': 326, 'w': 190, 'h': 40, 'r': 6, 'fill': '#f3f4f6', 'only': 'real'},
  {'k': 'text', 'x': 30, 'y': 351, 't': 'Open the SGBank app', 'size': 14, 'fill': '#5b6070', 'only': 'real'},
  {'k': 'text', 'x': 16, 'y': 396, 't': {'real': 'Or call the number on the back of your card.', 'fake': 'Or call our Fraud Hotline: +65 6812 4417'}, 'size': 13,
   'flag': 'Never call a number from the message. It goes to the scammer, who then "transfers you to the police"'},
  {'k': 'rect', 'x': 0, 'y': 414, 'w': W, 'h': 1, 'fill': '#e1e3e8'},
  {'k': 'text', 'x': 16, 'y': 436, 't': 'SGBank (example) will never ask for your PIN or OTP.', 'size': 11, 'fill': '#8a8f9c'}]})

# 3. Bank login page: the real address vs the bank's name at the START of a longer, fake address
P.append({'id': 'login-page', 'app': 'Web page', 'act': 1, 'kind': 'phishing', 'alt': 'A bank\'s online banking login page',
  'tip': 'Read the address from the right: the real site is what comes just before the first "/". A bank login never asks for your card number.', 'els': status('#eef0f3') + [
  {'k': 'rect', 'x': 0, 'y': 26, 'w': W, 'h': 46, 'fill': '#eef0f3'},
  {'k': 'rect', 'x': 10, 'y': 32, 'w': 340, 'h': 32, 'r': 16, 'fill': '#fff'},
  {'k': 'text', 'x': 22, 'y': 53, 't': {'real': '🔒 ibanking.sgbank.com.sg/login', 'fake': '🔒 ibanking.sgbank.com.sg.secure-login.co'}, 'size': 12,
   'flag': 'The bank\'s name is at the start, but the real address ends in secure-login.co. Read addresses from the right'},
  {'k': 'rect', 'x': 0, 'y': 72, 'w': W, 'h': 54, 'fill': '#c8102e'},
  {'k': 'text', 'x': 16, 'y': 106, 't': 'SGBank', 'size': 22, 'bold': True, 'fill': '#fff'},
  {'k': 'text', 'x': 344, 'y': 104, 't': 'EN | 中文', 'size': 12, 'fill': '#fff', 'end': True},
  {'k': 'text', 'x': 16, 'y': 162, 't': 'Log in to Digital Banking', 'size': 18, 'bold': True},
  {'k': 'text', 'x': 16, 'y': 186, 't': {'real': 'Never share your PIN or OTP with anyone.', 'fake': 'Your session will expire in 04:59.'}, 'size': 13,
   'fill': {'real': '#5b6070', 'fake': '#b3261e'}, 'flag': 'A countdown on a login page is there to rush you'},
  {'k': 'text', 'x': 16, 'y': 222, 't': 'User ID', 'size': 13, 'bold': True}, {'k': 'rect', 'x': 16, 'y': 230, 'w': 328, 'h': 38, 'r': 6, 'stroke': '#cfd5df'},
  {'k': 'text', 'x': 16, 'y': 294, 't': 'PIN', 'size': 13, 'bold': True}, {'k': 'rect', 'x': 16, 'y': 302, 'w': 328, 'h': 38, 'r': 6, 'stroke': '#cfd5df'},
  {'k': 'text', 'x': 16, 'y': 366, 't': 'Card number (to verify your identity)', 'size': 13, 'bold': True, 'only': 'fake'},
  {'k': 'rect', 'x': 16, 'y': 374, 'w': 328, 'h': 38, 'r': 6, 'stroke': '#cfd5df', 'only': 'fake'},
  {'k': 'flagbox', 'x': 12, 'y': 350, 'w': 336, 'h': 66, 'flag': 'A bank login never asks for your card number as well'},
  {'k': 'text', 'x': 16, 'y': 372, 't': 'Forgot User ID or PIN?', 'size': 13, 'fill': '#c8102e', 'only': 'real'},
  {'k': 'text', 'x': 16, 'y': 398, 't': 'Log in with the SGBank app instead', 'size': 13, 'fill': '#c8102e', 'only': 'real'},
  {'k': 'rect', 'x': 16, 'y': 430, 'w': 328, 'h': 44, 'r': 6, 'fill': '#c8102e'},
  {'k': 'text', 'x': 156, 'y': 458, 't': 'Log in', 'size': 15, 'bold': True, 'fill': '#fff'},
  {'k': 'text', 'x': 16, 'y': 502, 't': 'SGBank (example) · Deposit Insurance Scheme member', 'size': 11, 'fill': '#8a8f9c'}]})

# 4. Creator giveaway DM: the real account vs a near-identical copycat handle
P.append({'id': 'dm-giveaway', 'app': 'Instagram-style DM', 'act': 1, 'kind': 'impersonation', 'alt': 'A direct message from a food creator about a giveaway',
  'tip': 'Check the handle letter by letter and the follower count, and look for the winners on the creator\'s own page. Real prizes never cost money.', 'els': status() + [
  {'k': 'rect', 'x': 0, 'y': 26, 'w': W, 'h': 66, 'fill': '#fff'}, {'k': 'rect', 'x': 0, 'y': 92, 'w': W, 'h': 1, 'fill': '#e1e3e8'},
  {'k': 'text', 'x': 14, 'y': 66, 't': '‹', 'size': 26, 'fill': '#101217'},
  {'k': 'circle', 'x': 52, 'y': 59, 'r': 18, 'fill': '#e4405f'},
  {'k': 'text', 'x': 80, 'y': 54, 't': {'real': 'shereen.eats.sg ✔', 'fake': 'shereen.eats.sg_'}, 'size': 15, 'bold': True,
   'flag': 'An extra underscore and no verified badge: a copycat of the real handle'},
  {'k': 'text', 'x': 80, 'y': 74, 't': {'real': '52.4k followers · 612 posts', 'fake': '2,316 followers · 14 posts'}, 'size': 12, 'fill': '#5b6070',
   'flag': 'The real creator has 52k followers. A copycat has a fraction of that'},
  {'k': 'text', 'x': 140, 'y': 116, 't': 'Today 7:30 PM', 'size': 11, 'fill': '#8a8f9c'},
  {'k': 'rect', 'x': 14, 'y': 128, 'w': 304, 'h': 48, 'r': 18, 'fill': '#efefef'},
  {'k': 'text', 'x': 28, 'y': 157, 't': 'Hi! Congrats, you won my 50k giveaway 🎉', 'size': 13},
  {'k': 'rect', 'x': 14, 'y': 184, 'w': 304, 'h': 66, 'r': 18, 'fill': '#efefef'},
  {'k': 'text', 'x': 28, 'y': 210, 't': {'real': 'I\'ll announce all 5 winners on my story', 'fake': 'Our sponsor needs a S$4.90 admin fee'}, 'size': 13,
   'flag': 'A prize never costs money to claim. The small fee is the scam'},
  {'k': 'text', 'x': 28, 'y': 230, 't': {'real': 'tonight. Your voucher code will be sent here.', 'fake': 'to release your S$300 voucher.'}, 'size': 13},
  {'k': 'rect', 'x': 14, 'y': 258, 'w': 304, 'h': 48, 'r': 18, 'fill': '#efefef'},
  {'k': 'text', 'x': 28, 'y': 287, 't': {'real': 'You don\'t need to pay anything! 💕', 'fake': 'PayNow 9284 1173 by tonight ya 🙏'}, 'size': 13,
   'flag': 'Paying a personal number by a deadline sends money straight to a stranger'},
  {'k': 'rect', 'x': 14, 'y': 324, 'w': 332, 'h': 40, 'r': 20, 'fill': '#fff', 'stroke': '#d6d9e0'},
  {'k': 'text', 'x': 32, 'y': 349, 't': 'Message…', 'size': 13, 'fill': '#8a8f9c'}]})

# 5. Marketplace listing: same item, same fair price; the seller and the deal terms differ
P.append({'id': 'market-listing', 'app': 'Marketplace', 'act': 1, 'kind': 'marketplace', 'alt': 'A marketplace listing for concert tickets',
  'tip': 'The price can look perfectly fair. Check the seller\'s history, keep the chat and payment on the app, and buy tickets only from the official seller.', 'els': status() + [
  {'k': 'rect', 'x': 0, 'y': 26, 'w': W, 'h': 44, 'fill': '#fff'},
  {'k': 'text', 'x': 14, 'y': 54, 't': '‹ TradeHub (example)', 'size': 15, 'fill': '#101217'},
  {'k': 'text', 'x': 346, 'y': 54, 't': '♡   ⤴', 'size': 15, 'fill': '#5b6070', 'end': True},
  {'k': 'rect', 'x': 0, 'y': 70, 'w': W, 'h': 140, 'fill': '#d6d9e0'}, {'k': 'text', 'x': 138, 'y': 152, 't': '🎫 🎫', 'size': 34},
  {'k': 'text', 'x': 16, 'y': 240, 't': '2 × Cat 2 tickets, Saturday concert', 'size': 17, 'bold': True},
  {'k': 'text', 'x': 16, 'y': 268, 't': 'S$248 each · original price', 'size': 15, 'bold': True, 'fill': '#0f9d76'},
  {'k': 'circle', 'x': 30, 'y': 304, 'r': 14, 'fill': '#1596d0'},
  {'k': 'text', 'x': 52, 'y': 300, 't': {'real': 'mel.music', 'fake': 'mel.music_'}, 'size': 14},
  {'k': 'text', 'x': 52, 'y': 318, 't': {'real': 'Joined 2019 · 214 reviews ★4.9', 'fake': 'Joined 3 weeks ago · 2 reviews'}, 'size': 12, 'fill': '#5b6070',
   'flag': 'A new account with almost no reviews selling in-demand tickets'},
  {'k': 'text', 'x': 16, 'y': 354, 't': {'real': 'Deal: meet-up at Tampines MRT, or buy', 'fake': 'Deal: PayNow first, e-ticket PDF sent'}, 'size': 14,
   'flag': 'Paying first by PayNow for a PDF means no protection, and e-tickets can be copied'},
  {'k': 'text', 'x': 16, 'y': 374, 't': {'real': 'with TradeHub Protect.', 'fake': 'after payment.'}, 'size': 14},
  {'k': 'text', 'x': 16, 'y': 402, 't': {'real': 'Questions? Chat with me here.', 'fake': 'Faster reply on Telegram: @mel_tix'}, 'size': 14,
   'flag': 'Moving you to Telegram takes you away from the app\'s protection and scam warnings'},
  {'k': 'rect', 'x': 16, 'y': 420, 'w': 328, 'h': 46, 'r': 23, 'fill': '#0f9d76'},
  {'k': 'text', 'x': {'real': 118, 'fake': 136}, 'y': 449, 't': {'real': 'Buy with Protect', 'fake': 'Chat to buy'}, 'size': 16, 'bold': True, 'fill': '#fff'}]})

# 6. Job ad: a real employer's post vs a task-scam ad that also says "no fees"
P.append({'id': 'job-post', 'app': 'Social feed', 'act': 1, 'kind': 'job', 'alt': 'A sponsored social media post about a part-time job',
  'tip': 'Real jobs name a real employer, pay normal rates and let you apply on their own site. Big daily pay for little work, Telegram contacts and "slots left" are task-scam signs, even when they say "no fees".', 'els': status() + [
  {'k': 'rect', 'x': 0, 'y': 26, 'w': W, 'h': 44, 'fill': '#fff'},
  {'k': 'text', 'x': 16, 'y': 55, 't': 'Feed', 'size': 18, 'bold': True},
  {'k': 'text', 'x': 346, 'y': 55, 't': '🔔 3', 'size': 14, 'fill': '#5b6070', 'end': True},
  {'k': 'rect', 'x': 12, 'y': 82, 'w': 336, 'h': 340, 'r': 14, 'fill': '#fff'},
  {'k': 'circle', 'x': 42, 'y': 112, 'r': 18, 'fill': {'real': '#1596d0', 'fake': '#7b4dff'}},
  {'k': 'text', 'x': 70, 'y': 108, 't': {'real': 'Kedai Retail (example) ✔', 'fake': 'SG Remote Works'}, 'size': 14, 'bold': True},
  {'k': 'text', 'x': 70, 'y': 126, 't': 'Sponsored', 'size': 12, 'fill': '#5b6070'},
  {'k': 'text', 'x': 26, 'y': 166, 't': {'real': 'Part-time retail assistant', 'fake': 'Part-time online assistant (WFH)'}, 'size': 17, 'bold': True},
  {'k': 'text', 'x': 26, 'y': 194, 't': {'real': 'S$11/hour · weekends · Orchard outlet', 'fake': 'S$80–S$250 a day · paid daily · 30 min'}, 'size': 14,
   'flag': 'Up to S$250 for 30 minutes a day, paid daily, is the lure of a task scam'},
  {'k': 'text', 'x': 26, 'y': 220, 't': 'No fees at any stage.', 'size': 14},
  {'k': 'text', 'x': 26, 'y': 246, 't': {'real': 'Apply: kedairetail.sg/careers', 'fake': 'Message our HR on Telegram: @sgremote_hr'}, 'size': 14,
   'flag': 'A Telegram handle instead of a company careers page. Task scams move you into Telegram groups'},
  {'k': 'text', 'x': 26, 'y': 272, 't': {'real': 'Interviews at our outlet, Mon–Fri.', 'fake': 'Only 12 slots left this week!'}, 'size': 14,
   'flag': '"Slots left" is fake scarcity to stop you checking'},
  {'k': 'rect', 'x': 26, 'y': 290, 'w': 308, 'h': 116, 'r': 10, 'fill': {'real': '#dff1fb', 'fake': '#efe7ff'}},
  {'k': 'text', 'x': 140, 'y': 360, 't': {'real': '🛍 👕', 'fake': '💻 📈'}, 'size': 30}]})

os.makedirs(os.path.join(ROOT, 'img', 'pairs'), exist_ok=True)
data = []
for p in P:
    flags, h = draw(p, 'fake')
    _, h2 = draw(p, 'real')
    data.append({'id': p['id'], 'app': p['app'], 'act': p['act'], 'kind': p['kind'], 'alt': p['alt'], 'width': W, 'height': h, 'realHeight': h2,
                 'real': 'img/pairs/' + p['id'] + '-real.svg', 'fake': 'img/pairs/' + p['id'] + '-fake.svg', 'flags': flags, 'tip': p['tip']})
with open(os.path.join(ROOT, 'pairs.js'), 'w', encoding='utf-8') as f:
    f.write('/* Real or fake? pairs. Generated by scripts/make_pairs.py: edit the spec there, then run it.\n'
            '   real/fake: the two pictures. flags: the differences on the fake one, in its own coordinates (rect: [x, y, w, h]).\n'
            '   act: which of the four actions it trains. kind: scam type for the field guide. Fictional brands only. */\n')
    f.write('window.PAIRS = ' + json.dumps(data, ensure_ascii=False, indent=1) + ';\n')
print(len(data), 'pairs,', sum(len(d['flags']) for d in data), 'differences')
