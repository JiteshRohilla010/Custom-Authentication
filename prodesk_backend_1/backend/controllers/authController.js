// controllers/authController.js
const User = require('../models/User');
const { generateToken } = require('../utils/jwt');
const sendOTPEmail = require('../utils/email');



exports.verifyOTP = async (req, res) => {
  try {
    const { userId, otp } = req.body;

    const user = await User.findById(userId);
    if (!user || !user.otp || !user.otp.code) {
      return res.status(400).json({ message: 'No OTP found for user' });
    }

    if (user.otp.code !== otp) {
      return res.status(400).json({ message: 'Invalid OTP' });
    }

    if (user.otp.expiresAt < Date.now()) {
      return res.status(400).json({ message: 'OTP expired' });
    }

    user.isVerified = true;
    // user.otp = undefined;
    await user.save();

    const token = generateToken(user._id);

    res.status(200).json({
      message: 'OTP verified successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isVerified: user.isVerified,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};



exports.register = async (req, res) => {
    console.log("API HIT");
  try {
    const { name, email, password } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create user
    const newUser = await User.create({ name, email, password });

    // Generate token
    const token = generateToken(newUser._id);

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
      token,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
    // console.error('Registration error:', error);
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Find user and include password
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    // 2. Match password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    // 3. Generate OTP and expiry
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiry = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    user.otp = { code: otp, expiresAt: otpExpiry };
    await user.save();

    // 4. Send OTP via email
    await sendOTPEmail(user.email, otp);

    // 5. Respond: ask frontend to verify OTP
    return res.status(200).json({
      message: 'OTP sent to your email',
      requiresOTP: true,
      userId: user._id,
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

