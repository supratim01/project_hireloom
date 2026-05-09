const Employer = require('../models/Employer.model');
const Employee = require('../models/Employee.model');
const { generateAccessToken, generateRefreshToken, verifyRefreshToken, setRefreshTokenCookie, clearRefreshTokenCookie } = require('../utils/jwt.utils');

const issueTokens = async (user, role, res) => {
  const payload = { id: user._id, role };
  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);
  user.refreshToken = refreshToken;
  await user.save({ validateBeforeSave: false });
  setRefreshTokenCookie(res, refreshToken);
  return accessToken;
};

exports.registerEmployer = async (req, res, next) => {
  try {
    const { fullName, email, mobile, password, companyName, companyWebsite, companyDescription, companyLocation } = req.body;
    if (await Employer.findOne({ email })) return res.status(409).json({ success: false, message: 'Email already registered' });
    const employer = await Employer.create({ fullName, email, mobile, password, company: { name: companyName, website: companyWebsite, description: companyDescription, location: companyLocation, logo: req.file?.path || null } });
    const accessToken = await issueTokens(employer, 'employer', res);
    res.status(201).json({ success: true, message: 'Registered successfully', accessToken, user: employer, role: 'employer' });
  } catch(err) { next(err); }
};

exports.loginEmployer = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const employer = await Employer.findOne({ email }).select('+password');
    if (!employer || !(await employer.comparePassword(password))) return res.status(401).json({ success: false, message: 'Invalid credentials' });
    if (!employer.isActive) return res.status(403).json({ success: false, message: 'Account deactivated' });
    const accessToken = await issueTokens(employer, 'employer', res);
    res.json({ success: true, message: 'Login successful', accessToken, user: employer, role: 'employer' });
  } catch(err) { next(err); }
};

exports.registerEmployee = async (req, res, next) => {
  try {
    const { fullName, email, mobile, password, currentAddress, dateOfBirth, skills, interestDomains } = req.body;
    if (await Employee.findOne({ email })) return res.status(409).json({ success: false, message: 'Email already registered' });
    const employee = await Employee.create({
      fullName, email, mobile, password, currentAddress, dateOfBirth,
      skills: skills ? (Array.isArray(skills) ? skills : skills.split(',').map(s=>s.trim())) : [],
      interestDomains: interestDomains ? (Array.isArray(interestDomains) ? interestDomains : interestDomains.split(',').map(s=>s.trim())) : [],
    });
    const accessToken = await issueTokens(employee, 'employee', res);
    res.status(201).json({ success: true, message: 'Account created', accessToken, user: employee, role: 'employee' });
  } catch(err) { next(err); }
};

exports.loginEmployee = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const employee = await Employee.findOne({ email }).select('+password');
    if (!employee || !(await employee.comparePassword(password))) return res.status(401).json({ success: false, message: 'Invalid credentials' });
    const accessToken = await issueTokens(employee, 'employee', res);
    res.json({ success: true, message: 'Login successful', accessToken, user: employee, role: 'employee' });
  } catch(err) { next(err); }
};

exports.refreshToken = async (req, res, next) => {
  try {
    const token = req.cookies.refreshToken;
    if (!token) return res.status(401).json({ success: false, message: 'No refresh token' });
    const decoded = verifyRefreshToken(token);
    let user = decoded.role === 'employer' ? await Employer.findById(decoded.id).select('+refreshToken') : await Employee.findById(decoded.id).select('+refreshToken');
    if (!user || user.refreshToken !== token) return res.status(401).json({ success: false, message: 'Invalid refresh token' });
    const accessToken = await issueTokens(user, decoded.role, res);
    res.json({ success: true, accessToken, role: decoded.role });
  } catch(err) { next(err); }
};

exports.logout = async (req, res, next) => {
  try {
    req.user.refreshToken = null;
    await req.user.save({ validateBeforeSave: false });
    clearRefreshTokenCookie(res);
    res.json({ success: true, message: 'Logged out' });
  } catch(err) { next(err); }
};

exports.getMe = (req, res) => res.json({ success: true, user: req.user, role: req.userRole });
