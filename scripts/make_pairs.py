"""Builds the "Real or fake?" pairs: a genuine-looking and a fake version of the same screen, from one spec,
so the two pictures and the hotspots can't drift apart. Writes img/pairs/<id>-real.svg, <id>-fake.svg and pairs.js.
Fictional brands only. Run: python scripts/make_pairs.py

Element keys: k (rect | text | circle | flagbox), x, y, w, h, r, fill, stroke, size, bold, u (underline).
A text can differ between versions: t={'real': '...', 'fake': '...'}. only='real' / 'fake' draws an element in one version.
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
            out.append(f'<text x="{el["x"]}" y="{el["y"]}" font-family="{FONT}" font-size="{size}" font-weight="{"700" if bold else "400"}" fill="{pick(el.get("fill", "#101217"), side)}"{deco}{anchor}>{html.escape(t)}</text>')
            bottom = max(bottom, el['y'] + 6)
            if side == 'fake' and el.get('flag'):
                w = min(W - el['x'] + 4, text_w(t, size, bold) + 8)
                flags.append({'shape': 'rect', 'points': [el['x'] - 4, el['y'] - size - 2, round(w), size + 10], 'reason': el['flag'], 'act': el.get('act', spec['act'])})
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
# 1. Delivery text message
P.append({'id': 'sms-parcel', 'app': 'SMS', 'act': 1, 'kind': 'phishing', 'alt': 'A text message about a parcel delivery',
  'tip': 'Real couriers use a registered sender name and never ask you to pay through a text link. Check deliveries in the app you ordered from.', 'els': status() + [
  {'k': 'rect', 'x': 0, 'y': 26, 'w': W, 'h': 62, 'fill': '#fff'}, {'k': 'rect', 'x': 0, 'y': 88, 'w': W, 'h': 1, 'fill': '#e1e3e8'},
  {'k': 'text', 'x': 14, 'y': 64, 't': '‹', 'size': 26, 'fill': '#1f6feb'},
  {'k': 'circle', 'x': 50, 'y': 57, 'r': 18, 'fill': {'real': '#e8590c', 'fake': '#9aa1ad'}},
  {'k': 'text', 'x': 44, 'y': 63, 't': {'real': 'P', 'fake': '#'}, 'size': 16, 'bold': True, 'fill': '#fff'},
  {'k': 'text', 'x': 78, 'y': 53, 't': {'real': 'ParcelGo', 'fake': '+00 8813 0000'}, 'size': 16, 'bold': True,
   'flag': 'A random number pretending to be a company. Real firms send from a registered sender name'},
  {'k': 'text', 'x': 78, 'y': 72, 't': 'Text message', 'size': 12, 'fill': '#5b6070'},
  {'k': 'text', 'x': 130, 'y': 112, 't': 'Today 9:12 PM', 'size': 11, 'fill': '#8a8f9c'},
  {'k': 'rect', 'x': 14, 'y': 124, 'w': 304, 'h': 156, 'r': 18, 'fill': '#e9eaee'},
  {'k': 'text', 'x': 30, 'y': 152, 't': 'ParcelGo: Parcel SG8812 is out for', 'size': 14},
  {'k': 'text', 'x': 30, 'y': 174, 't': 'delivery today, 2pm to 5pm.', 'size': 14},
  {'k': 'text', 'x': 30, 'y': 204, 't': {'real': 'Track it in the ParcelGo app.', 'fake': 'Unpaid delivery fee: $1.99'}, 'size': 14,
   'flag': 'A tiny fee is bait to get your card details'},
  {'k': 'text', 'x': 30, 'y': 232, 't': {'real': 'Not home? Reschedule in the app.', 'fake': 'Pay within 12 hours or it returns.'}, 'size': 14,
   'flag': 'A countdown is there to stop you checking'},
  {'k': 'text', 'x': 30, 'y': 262, 't': {'real': 'We never ask for payment by SMS.', 'fake': 'parcelgo-sg.help/pay'}, 'size': 14,
   'fill': {'real': '#101217', 'fake': '#1f6feb'}, 'flag': 'A look-alike link. Never pay through a link in a text'},
  {'k': 'text', 'x': 30, 'y': 302, 't': 'Reply STOP to opt out', 'size': 11, 'fill': '#8a8f9c'},
  {'k': 'rect', 'x': 14, 'y': 318, 'w': 332, 'h': 40, 'r': 20, 'fill': '#fff', 'stroke': '#d6d9e0'},
  {'k': 'text', 'x': 32, 'y': 343, 't': 'Text message', 'size': 13, 'fill': '#8a8f9c'}]})

# 2. Bank email
P.append({'id': 'email-bank', 'app': 'Email', 'act': 1, 'kind': 'phishing', 'alt': 'An email from a bank',
  'tip': 'Your bank uses your name, sends from its own domain, and never puts a login button in an email. Open the bank\'s app yourself.', 'els': status() + [
  {'k': 'rect', 'x': 0, 'y': 26, 'w': W, 'h': 44, 'fill': '#fff'},
  {'k': 'text', 'x': 14, 'y': 54, 't': '‹ Inbox (3)', 'size': 15, 'fill': '#1f6feb'},
  {'k': 'text', 'x': 346, 'y': 54, 't': '🗑   ⋯', 'size': 15, 'fill': '#5b6070', 'end': True},
  {'k': 'text', 'x': 16, 'y': 104, 't': {'real': 'Your December statement is ready', 'fake': 'URGENT: Account suspended'}, 'size': 18, 'bold': True,
   'flag': 'Panic in the subject line pushes you to act before thinking'},
  {'k': 'circle', 'x': 34, 'y': 138, 'r': 18, 'fill': '#1f9d55'},
  {'k': 'text', 'x': 28, 'y': 144, 't': 'S', 'size': 16, 'bold': True, 'fill': '#fff'},
  {'k': 'text', 'x': 62, 'y': 134, 't': 'SGBank (example)', 'size': 14, 'bold': True},
  {'k': 'text', 'x': 62, 'y': 152, 't': {'real': 'notify@sgbank.com.sg', 'fake': 'alerts@sgbank-secure.co'}, 'size': 12, 'fill': '#5b6070',
   'flag': 'The sender\'s address isn\'t the bank\'s own domain'},
  {'k': 'text', 'x': 62, 'y': 170, 't': 'to me · 9:02 AM', 'size': 12, 'fill': '#8a8f9c'},
  {'k': 'text', 'x': 16, 'y': 208, 't': {'real': 'Dear Wei Ling,', 'fake': 'Dear Valued Customer,'}, 'size': 15,
   'flag': 'Your real bank knows your name'},
  {'k': 'text', 'x': 16, 'y': 236, 't': {'real': 'Your statement for December is', 'fake': 'We detected unusual activity and'}, 'size': 15},
  {'k': 'text', 'x': 16, 'y': 256, 't': {'real': 'now available in the SGBank app.', 'fake': 'have suspended your account.'}, 'size': 15},
  {'k': 'text', 'x': 16, 'y': 286, 't': {'real': 'We never send links or ask for', 'fake': 'Verify within 24 hours to avoid'}, 'size': 15,
   'flag': 'A 24-hour deadline is pressure, not information'},
  {'k': 'text', 'x': 16, 'y': 306, 't': {'real': 'your password or OTP.', 'fake': 'permanent closure.'}, 'size': 15},
  {'k': 'rect', 'x': 16, 'y': 326, 'w': 200, 'h': 44, 'r': 8, 'fill': '#e5243b', 'only': 'fake'},
  {'k': 'text', 'x': 44, 'y': 354, 't': 'VERIFY ACCOUNT', 'size': 15, 'bold': True, 'fill': '#fff', 'only': 'fake'},
  {'k': 'flagbox', 'x': 12, 'y': 322, 'w': 208, 'h': 52, 'flag': 'A login button in an email leads to a fake site'},
  {'k': 'text', 'x': 16, 'y': 354, 't': 'Open the SGBank app to view it.', 'size': 15, 'only': 'real'},
  {'k': 'rect', 'x': 0, 'y': 392, 'w': W, 'h': 1, 'fill': '#e1e3e8'},
  {'k': 'text', 'x': 16, 'y': 414, 't': 'SGBank (example) · Customer Care · Unsubscribe', 'size': 11, 'fill': '#8a8f9c'}]})

# 3. Login page in a browser
P.append({'id': 'login-page', 'app': 'Web page', 'act': 1, 'kind': 'phishing', 'alt': 'A sign-in page for a streaming service',
  'tip': 'Type the address yourself or use the app. A padlock only means the connection is encrypted, not that the site is real.', 'els': status('#eef0f3') + [
  {'k': 'rect', 'x': 0, 'y': 26, 'w': W, 'h': 46, 'fill': '#eef0f3'},
  {'k': 'rect', 'x': 12, 'y': 32, 'w': 336, 'h': 32, 'r': 16, 'fill': '#fff'},
  {'k': 'text', 'x': 28, 'y': 53, 't': {'real': '🔒 streambox.sg/login', 'fake': '🔒 streambox-account-help.net'}, 'size': 13,
   'flag': 'A look-alike address. The real service wouldn\'t use "account-help.net"'},
  {'k': 'rect', 'x': 0, 'y': 72, 'w': W, 'h': 38, 'fill': {'real': '#f1edff', 'fake': '#e5243b'}},
  {'k': 'text', 'x': 16, 'y': 97, 't': {'real': 'Sign in to keep watching', 'fake': 'Offer ends in 09:59. Act now!'}, 'size': 14, 'bold': True,
   'fill': {'real': '#5b3fd1', 'fake': '#fff'}, 'flag': 'A countdown rushes you past checking'},
  {'k': 'text', 'x': 16, 'y': 150, 't': 'StreamBox', 'size': 26, 'bold': True, 'fill': '#7b4dff'},
  {'k': 'text', 'x': 16, 'y': 180, 't': {'real': 'Welcome back.', 'fake': 'Your account will be deleted today.'}, 'size': 15,
   'flag': 'A threat to make you panic'},
  {'k': 'text', 'x': 16, 'y': 218, 't': 'Email', 'size': 13, 'bold': True}, {'k': 'rect', 'x': 16, 'y': 226, 'w': 328, 'h': 38, 'r': 8, 'stroke': '#d6d9e0'},
  {'k': 'text', 'x': 16, 'y': 290, 't': 'Password', 'size': 13, 'bold': True}, {'k': 'rect', 'x': 16, 'y': 298, 'w': 328, 'h': 38, 'r': 8, 'stroke': '#d6d9e0'},
  {'k': 'text', 'x': 16, 'y': 362, 't': 'Card number to reactivate', 'size': 13, 'bold': True, 'only': 'fake'},
  {'k': 'rect', 'x': 16, 'y': 370, 'w': 328, 'h': 38, 'r': 8, 'stroke': '#d6d9e0', 'only': 'fake'},
  {'k': 'flagbox', 'x': 12, 'y': 346, 'w': 336, 'h': 66, 'flag': 'A sign-in page never needs your card number'},
  {'k': 'rect', 'x': 16, 'y': 352, 'w': 16, 'h': 16, 'r': 3, 'stroke': '#9aa1ad', 'only': 'real'},
  {'k': 'text', 'x': 40, 'y': 365, 't': 'Remember me on this device', 'size': 13, 'only': 'real'},
  {'k': 'text', 'x': 16, 'y': 396, 't': 'Forgot password?', 'size': 13, 'fill': '#5b3fd1', 'only': 'real'},
  {'k': 'rect', 'x': 16, 'y': 428, 'w': 328, 'h': 46, 'r': 23, 'fill': '#7b4dff'},
  {'k': 'text', 'x': 148, 'y': 457, 't': 'Sign in', 'size': 16, 'bold': True, 'fill': '#fff'},
  {'k': 'text', 'x': 92, 'y': 504, 't': 'New here? Create an account', 'size': 13, 'fill': '#5b6070'}]})

# 4. Giveaway DM
P.append({'id': 'dm-giveaway', 'app': 'Social DM', 'act': 1, 'kind': 'impersonation', 'alt': 'A direct message about a giveaway',
  'tip': 'Check the account: real brand pages have history and followers. A prize never needs your login code.', 'els': status() + [
  {'k': 'rect', 'x': 0, 'y': 26, 'w': W, 'h': 66, 'fill': '#fff'}, {'k': 'rect', 'x': 0, 'y': 92, 'w': W, 'h': 1, 'fill': '#e1e3e8'},
  {'k': 'text', 'x': 14, 'y': 66, 't': '‹', 'size': 26, 'fill': '#101217'},
  {'k': 'circle', 'x': 52, 'y': 59, 'r': 18, 'fill': '#ff8a00'},
  {'k': 'text', 'x': 80, 'y': 54, 't': {'real': 'starcrest.official ✓', 'fake': 'starcrest.giveaway_sg'}, 'size': 15, 'bold': True,
   'flag': 'A look-alike name, not the brand\'s verified account'},
  {'k': 'text', 'x': 80, 'y': 74, 't': {'real': '1,204 posts · 86.1k followers', 'fake': '0 posts · 12 followers'}, 'size': 12, 'fill': '#5b6070',
   'flag': 'A brand-new account with no posts is not an official page'},
  {'k': 'text', 'x': 112, 'y': 116, 't': 'PicShare (example) · Today', 'size': 11, 'fill': '#8a8f9c'},
  {'k': 'rect', 'x': 14, 'y': 130, 'w': 304, 'h': 48, 'r': 18, 'fill': '#e9eaee'},
  {'k': 'text', 'x': 28, 'y': 160, 't': {'real': 'Thanks for entering our giveaway! 🎉', 'fake': 'Congrats!! You WON a $500 voucher'}, 'size': 14,
   'flag': 'You never entered, so you can\'t have won'},
  {'k': 'rect', 'x': 14, 'y': 186, 'w': 304, 'h': 70, 'r': 18, 'fill': '#e9eaee'},
  {'k': 'text', 'x': 28, 'y': 214, 't': {'real': 'Winners are announced on our page', 'fake': 'Send us the 6-digit code we SMS'}, 'size': 14,
   'flag': 'That code is your login code. Sharing it hands over your account'},
  {'k': 'text', 'x': 28, 'y': 236, 't': {'real': 'on 20 Dec. Good luck!', 'fake': 'you to confirm your prize.'}, 'size': 14},
  {'k': 'rect', 'x': 14, 'y': 264, 'w': 280, 'h': 44, 'r': 18, 'fill': '#e9eaee'},
  {'k': 'text', 'x': 28, 'y': 292, 't': {'real': 'We never ask for codes or payment.', 'fake': 'Only 2 hours left!'}, 'size': 14,
   'flag': 'A deadline to rush you'},
  {'k': 'rect', 'x': 14, 'y': 326, 'w': 332, 'h': 40, 'r': 20, 'fill': '#fff', 'stroke': '#d6d9e0'},
  {'k': 'text', 'x': 32, 'y': 351, 't': 'Message…', 'size': 13, 'fill': '#8a8f9c'}]})

# 5. Marketplace listing
P.append({'id': 'market-listing', 'app': 'Marketplace', 'act': 1, 'kind': 'marketplace', 'alt': 'A marketplace listing for concert tickets',
  'tip': 'Use the app\'s protected checkout or meet in person. Check the seller\'s history, and never send a deposit by bank transfer.', 'els': status() + [
  {'k': 'rect', 'x': 0, 'y': 26, 'w': W, 'h': 44, 'fill': '#fff'},
  {'k': 'text', 'x': 14, 'y': 54, 't': '‹ TradeHub (example)', 'size': 15, 'fill': '#101217'},
  {'k': 'text', 'x': 346, 'y': 54, 't': '♡   ⤴', 'size': 15, 'fill': '#5b6070', 'end': True},
  {'k': 'rect', 'x': 0, 'y': 70, 'w': W, 'h': 150, 'fill': '#d6d9e0'}, {'k': 'text', 'x': 138, 'y': 158, 't': '🎫 🎫', 'size': 34},
  {'k': 'text', 'x': 16, 'y': 252, 't': 'Concert tickets x2, Saturday', 'size': 18, 'bold': True},
  {'k': 'text', 'x': 16, 'y': 282, 't': {'real': '$260 each', 'fake': '$60 each (usual price $250)'}, 'size': 16, 'bold': True,
   'flag': 'Far below the usual price for a sold-out show'},
  {'k': 'circle', 'x': 30, 'y': 318, 'r': 14, 'fill': '#1596d0'},
  {'k': 'text', 'x': 52, 'y': 314, 't': {'real': 'Seller: mel.music', 'fake': 'Seller: tix_deals99'}, 'size': 14},
  {'k': 'text', 'x': 52, 'y': 332, 't': {'real': 'Joined 2019 · 214 reviews ★4.9', 'fake': 'Joined today · 0 reviews'}, 'size': 12, 'fill': '#5b6070',
   'flag': 'A new account with no reviews has nothing to lose'},
  {'k': 'text', 'x': 16, 'y': 372, 't': {'real': 'Pay with in-app checkout (buyer', 'fake': 'Bank transfer only, no in-app checkout.'}, 'size': 14,
   'flag': 'Skipping the app\'s checkout removes your buyer protection'},
  {'k': 'text', 'x': 16, 'y': 394, 't': {'real': 'protection) or meet at the MRT.', 'fake': 'Many people asking. Pay a deposit now.'}, 'size': 14,
   'flag': 'Fake competition rushes you into paying'},
  {'k': 'rect', 'x': 16, 'y': 414, 'w': 328, 'h': 46, 'r': 23, 'fill': '#1f9d55'},
  {'k': 'text', 'x': 134, 'y': 443, 't': 'Chat to buy', 'size': 16, 'bold': True, 'fill': '#fff'}]})

# 6. Job post
P.append({'id': 'job-post', 'app': 'Social feed', 'act': 1, 'kind': 'job', 'alt': 'A social media post about a job',
  'tip': 'Real jobs pay you, name a real company, and let you apply through their own site. Fees, private chats and "slots left" are scam signs.', 'els': status() + [
  {'k': 'rect', 'x': 0, 'y': 26, 'w': W, 'h': 44, 'fill': '#fff'},
  {'k': 'text', 'x': 16, 'y': 55, 't': 'Feed', 'size': 18, 'bold': True},
  {'k': 'text', 'x': 346, 'y': 55, 't': '🔔 3', 'size': 14, 'fill': '#5b6070', 'end': True},
  {'k': 'rect', 'x': 12, 'y': 82, 'w': 336, 'h': 346, 'r': 14, 'fill': '#fff'},
  {'k': 'circle', 'x': 42, 'y': 112, 'r': 18, 'fill': {'real': '#1596d0', 'fake': '#7b4dff'}},
  {'k': 'text', 'x': 70, 'y': 108, 't': {'real': 'Kedai Retail (example) ✓', 'fake': 'Easy Jobs SG'}, 'size': 14, 'bold': True},
  {'k': 'text', 'x': 70, 'y': 126, 't': 'Sponsored', 'size': 12, 'fill': '#5b6070'},
  {'k': 'text', 'x': 26, 'y': 170, 't': {'real': 'Part-time retail assistant', 'fake': 'EARN $500/DAY from home!'}, 'size': 18, 'bold': True,
   'flag': 'Pay that high for no skills is the classic lure'},
  {'k': 'text', 'x': 26, 'y': 200, 't': {'real': '$11/hour · weekends · Orchard', 'fake': 'No experience. Just like posts.'}, 'size': 14},
  {'k': 'text', 'x': 26, 'y': 228, 't': {'real': 'No fees at any stage.', 'fake': 'Registration fee $30 (refundable)'}, 'size': 14,
   'flag': 'Real employers never charge you to start'},
  {'k': 'text', 'x': 26, 'y': 256, 't': {'real': 'Apply on our careers page.', 'fake': 'Message us on a private chat app.'}, 'size': 14,
   'flag': 'Moving you to a private chat removes the platform\'s protection'},
  {'k': 'text', 'x': 26, 'y': 284, 't': {'real': 'Interviews at our office, Mon–Fri.', 'fake': 'Only 5 slots left today!!'}, 'size': 14,
   'flag': 'Fake scarcity to stop you thinking'},
  {'k': 'rect', 'x': 26, 'y': 302, 'w': 308, 'h': 110, 'r': 10, 'fill': {'real': '#dff1fb', 'fake': '#ffe58a'}},
  {'k': 'text', 'x': 140, 'y': 368, 't': {'real': '🛍 👕', 'fake': '💸 💸'}, 'size': 30}]})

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
