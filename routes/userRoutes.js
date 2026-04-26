const express = require('express');
const router = express.Router();
const { registerUser, getUsers, deleteUser } = require('../controllers/userController');
const { triggerBirthdayCheck } = require('../controllers/cronController');

router.post('/', registerUser);
router.get('/', getUsers);
router.delete('/:id', deleteUser);
router.post('/trigger-check', triggerBirthdayCheck);

module.exports = router;