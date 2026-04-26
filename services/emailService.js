const nodemailer = require('nodemailer');

function createTransporter() {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });
}

function birthdayEmailHTML(username) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Lato:wght@300;400&display=swap');
    body { margin:0; padding:0; background:#0d0d0d; font-family:'Lato',sans-serif; }
    .wrapper { max-width:600px; margin:0 auto; background:#0d0d0d; }
    .hero { background: linear-gradient(135deg, #1a0533 0%, #0d1a33 50%, #001a1a 100%);
      padding: 60px 40px; text-align:center; }
    .confetti { font-size:28px; letter-spacing:12px; margin-bottom:20px; }
    h1 { font-family:'Playfair Display',serif; color:#f5c842; font-size:42px;
      margin:0 0 12px; line-height:1.2; }
    .subtitle { color:#c9b8e8; font-size:16px; font-weight:300; letter-spacing:2px;
      text-transform:uppercase; }
    .body { background:#111; padding:48px 40px; }
    .greeting { color:#e8e8e8; font-size:20px; line-height:1.7; margin-bottom:28px; }
    .name { color:#f5c842; font-weight:700; font-family:'Playfair Display',serif; }
    .message { background: linear-gradient(135deg, #1a0a2e, #0a1628);
      border-left: 3px solid #f5c842; border-radius:0 12px 12px 0;
      padding:24px 28px; color:#c9b8e8; font-size:16px; line-height:1.8; margin-bottom:32px; }
    .wishes { display:flex; gap:16px; flex-wrap:wrap; margin-bottom:32px; }
    .wish-chip { background:#1a1a2e; border:1px solid #333; border-radius:20px;
      padding:8px 18px; color:#a78bfa; font-size:13px; }
    .cta-text { color:#888; font-size:14px; line-height:1.6; text-align:center; }
    .footer { background:#0a0a0a; padding:28px 40px; text-align:center; border-top:1px solid #1a1a1a; }
    .footer p { color:#444; font-size:12px; margin:4px 0; }
  </style>
</head>
<body>
<div class="wrapper">
  <div class="hero">
    <div class="confetti">✨ 🎉 ✨</div>
    <h1>Happy Birthday!</h1>
    <p class="subtitle">Wishing you a wonderful day</p>
  </div>
  <div class="body">
    <p class="greeting">Dear <span class="name">${username}</span>, 🎊</p>
    <div class="message">
      On this very special day, we want to pause and celebrate YOU.
      Another year of growth, laughter, and beautiful memories —
      and we're grateful you're a part of our journey.
      May this birthday bring you all the joy, love, and happiness
      you so richly deserve. 🌟
    </div>
    <div class="wishes">
      <span class="wish-chip">🥂 Cheers to you</span>
      <span class="wish-chip">🌈 Endless possibilities</span>
      <span class="wish-chip">💫 Dreams come true</span>
      <span class="wish-chip">❤️ Health & happiness</span>
    </div>
    <p class="cta-text">
      Here's to another year full of adventures and achievements.<br/><br/>
      <strong style="color:#f5c842">May your day be as amazing as you are!</strong>
    </p>
  </div>
  <div class="footer">
    <p>Sent with 💛 from our team</p>
    <p>© ${new Date().getFullYear()} Birthday Reminder System</p>
  </div>
</div>
</body>
</html>`;
}

const sendBirthdayEmail = async (user) => {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    console.log(`[MOCK EMAIL] Would send to ${user.email} (${user.username})`);
    return { mocked: true };
  }

  const transporter = createTransporter();
  return transporter.sendMail({
    from: `"Birthday Bot 🎂" <${process.env.GMAIL_USER}>`,
    to: user.email,
    subject: `🎉 Happy Birthday, ${user.username}!`,
    html: birthdayEmailHTML(user.username),
  });
};

module.exports = { sendBirthdayEmail };