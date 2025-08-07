const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');
const passport = require('passport');
const { generateToken } = require('../utils/jwt');
const { verifyOTP } = require('../controllers/authController');


router.post('/verify-otp', verifyOTP);
// Redirect to Google
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

// Google redirects here
router.get('/google/callback',
  passport.authenticate('google', { session: false, failureRedirect: '/login' }),
  (req, res) => {
    const token = generateToken(req.user._id);

    // ✅ Redirect to frontend with token as query param
    res.redirect(`http://localhost:5173/google-success?token=${token}`);
  }
);



router.get('/admin-only', protect, authorizeRoles('admin'), (req, res) => {
  res.json({
    message: 'Welcome Admin!',
    user: req.user,
  });
});


router.post('/register', register);
router.post('/login', login);

module.exports = router;
