const { checkBirthdays } = require('../cron/birthdayCron');

// @desc    Manually trigger birthday check (for testing)
// @route   POST /api/trigger-check
const triggerBirthdayCheck = async (req, res) => {
  try {
    const celebrants = await checkBirthdays();
    res.json({ checked: true, celebrantsToday: celebrants.length, celebrants });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { triggerBirthdayCheck };