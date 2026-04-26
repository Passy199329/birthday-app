# 🎂 Birthday Reminder App

A full-stack Node.js application that automatically sends personalized birthday emails to your customers every day at 7:00 AM. Built with an MVC architecture using Express, MongoDB, and Nodemailer.

---

## ✨ Features

- 📝 Register customers with name, email, and date of birth
- 🗄️ MongoDB Atlas cloud database
- ⏰ Cron job runs automatically every day at 7:00 AM (Lagos/WAT)
- 📧 Beautiful HTML birthday emails via Gmail + Nodemailer
- 🌐 Clean web UI to manage all registrations
- 🗑️ Delete customers from the dashboard
- 🔍 Manual trigger to test birthday emails instantly

---

## 🏗️ Project Structure (MVC)

```
birthday-app/
├── config/
│   └── db.js                 # MongoDB connection
├── controllers/
│   ├── userController.js     # User CRUD logic
│   └── cronController.js     # Manual trigger logic
├── cron/
│   └── birthdayCron.js       # Scheduled birthday check
├── models/
│   └── User.js               # Mongoose user schema
├── routes/
│   └── userRoutes.js         # API route definitions
├── services/
│   └── emailService.js       # Nodemailer email logic
├── public/
│   └── index.html            # Frontend UI
├── .env.example              # Environment variable template
├── .gitignore
└── server.js                 # App entry point
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [MongoDB Atlas](https://www.mongodb.com/atlas) account (free tier)
- Gmail account with [App Password](https://myaccount.google.com/apppasswords) enabled

### Installation

**1. Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/birthday-app.git
cd birthday-app
```

**2. Install dependencies**
```bash
npm install
```

**3. Set up environment variables**
```bash
cp .env.example .env
```

Edit `.env` with your credentials:
```
MONGO_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/birthdayDB
GMAIL_USER=your@gmail.com
GMAIL_APP_PASSWORD=your-16-char-app-password
PORT=3000
```

**4. Start the server**
```bash
npm start
```

**5. Open in browser**
```
http://localhost:3000
```

---

## 🔑 Environment Variables

| Variable | Description |
|----------|-------------|
| `MONGO_URI` | MongoDB Atlas connection string |
| `GMAIL_USER` | Your Gmail address |
| `GMAIL_APP_PASSWORD` | Gmail App Password (not your regular password) |
| `PORT` | Server port (default: 3000) |

> **How to get a Gmail App Password:**
> 1. Enable 2-Step Verification on your Google account
> 2. Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
> 3. Create a new app password and copy the 16-character code

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/users` | Get all registered users |
| `POST` | `/api/users` | Register a new user |
| `DELETE` | `/api/users/:id` | Delete a user |
| `POST` | `/api/users/trigger-check` | Manually trigger birthday check |

### Example Request — Register User
```json
POST /api/users
Content-Type: application/json

{
  "username": "Adaeze Okonkwo",
  "email": "adaeze@example.com",
  "dob": "1995-04-26"
}
```

---

## ⏰ Cron Job

The birthday check runs automatically at **7:00 AM WAT (Africa/Lagos)** every day.

To change the timezone, edit `cron/birthdayCron.js`:
```js
cron.schedule('0 7 * * *', ..., { timezone: 'Africa/Lagos' });
```

---

## 🧪 Testing Emails

Without Gmail credentials set, the app runs in **mock mode** — birthday emails are logged to the console instead of sent. This is useful for local testing.

To test with real emails:
1. Add a user with **today's date** as their birthday
2. Click **"Test — Check Today's Birthdays"** on the dashboard
3. Check the registered email inbox

---

## 🌍 Deployment

This app is deployed on [Railway](https://railway.app).

To deploy your own instance:
1. Push code to GitHub
2. Connect repo to Railway
3. Add environment variables in Railway dashboard
4. Deploy!

---

## 🛠️ Built With

- [Express.js](https://expressjs.com/) — Web framework
- [Mongoose](https://mongoosejs.com/) — MongoDB ODM
- [Nodemailer](https://nodemailer.com/) — Email sending
- [node-cron](https://www.npmjs.com/package/node-cron) — Task scheduling
- [MongoDB Atlas](https://www.mongodb.com/atlas) — Cloud database
- [dotenv](https://www.npmjs.com/package/dotenv) — Environment variables



