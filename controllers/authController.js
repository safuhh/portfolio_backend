const jwt = require('jsonwebtoken');

const login = async (req, res) => {
  const { email, password } = req.body;

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@yourdomain.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'YourStrongPassword123';
  const jwtSecret = process.env.JWT_SECRET || 'fallback_secret_for_dev_only';

  if (email !== adminEmail) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  // Simple direct password compare as required by the spec
  const isMatch = password === adminPassword;

  if (!isMatch) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = jwt.sign(
    { role: 'admin' },
    jwtSecret,
    { expiresIn: '7d' }
  );

  // Send as httpOnly cookie
  res.cookie('admin_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax', // support cross-origin local dev
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
  });

  res.status(200).json({ message: 'Login successful' });
};

const logout = (req, res) => {
  res.clearCookie('admin_token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax'
  });
  res.status(200).json({ message: 'Logged out' });
};

// Check if admin is authenticated
const checkAuth = (req, res) => {
  const token = req.cookies.admin_token;
  const jwtSecret = process.env.JWT_SECRET || 'fallback_secret_for_dev_only';

  if (!token) {
    return res.status(401).json({ authenticated: false, message: 'Unauthorized — no token' });
  }

  try {
    const decoded = jwt.verify(token, jwtSecret);
    if (decoded.role !== 'admin') {
      return res.status(403).json({ authenticated: false, message: 'Forbidden' });
    }
    return res.status(200).json({ authenticated: true, role: 'admin' });
  } catch (err) {
    return res.status(401).json({ authenticated: false, message: 'Invalid or expired token' });
  }
};

module.exports = { login, logout, checkAuth };
