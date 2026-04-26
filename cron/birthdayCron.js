const cron = require('node-cron');
const User = require('../models/User');
const { sendBirthdayEmail } = require('../services/emailService');

const checkBirthdays = async () => {
  const now = new Date();
  const month = now.getMonth() + 1;
  const day = now.getDate();

  const celebrants = await User.aggregate([
    {
      $addFields: {
        dobMonth: { $month: '$dob' },
        dobDay: { $dayOfMonth: '$dob' },
      },
    },
    {
      $match: { dobMonth: month, dobDay: day },
    },
  ]);

  console.log(`[${new Date().toISOString()}] Birthday check — found ${celebrants.length} today.`);

  for (const user of celebrants) {
    try {
      await sendBirthdayEmail(user);
      console.log(`  ✓ Email sent to ${user.username} <${user.email}>`);
    } catch (err) {
      console.error(`  ✗ Failed to email ${user.email}:`, err.message);
    }
  }

  return celebrants;
};

const startCronJob = () => {
  // Runs every day at 7:00 AM Lagos time (WAT)
  cron.schedule(
    '0 7 * * *',
    () => {
      console.log('⏰ Running birthday cron job...');
      checkBirthdays();
    },
    { timezone: 'Africa/Lagos' }
  );
  console.log('✓ Cron job scheduled: daily at 7:00 AM (Africa/Lagos)');
};

module.exports = { startCronJob, checkBirthdays };