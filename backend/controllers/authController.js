import User from "../models/User.js";
import { generateToken } from "../config/jwt.js";
import crypto from "crypto";
import { sendEmail } from "../utils/emailService.js";
import { UAParser } from "ua-parser-js";
import axios from "axios";

// Simple password strength check for registration
const isStrongPassword = (password) => {
  if (!password || password.length < 8) return false;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);
  return hasUpper && hasLower && hasNumber && hasSymbol;
};

/**
 * @desc Register new user (Shop Owner)
 * @route POST /api/auth/register
 */
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, shopName, phone } = req.body;

    // Validate inputs
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "Please fill all required fields" });
    }

    if (!isStrongPassword(password)) {
      return res.status(400).json({
        message:
          "Password too weak. Use at least 8 characters with uppercase, lowercase, number, and symbol.",
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Create new user
    const user = await User.create({
      name,
      email,
      password,
      shopName,
      phone,
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        shopName: user.shopName,
        phone: user.phone,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: "Invalid user data" });
    }
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

/**
 * @desc Login existing user
 * @route POST /api/auth/login
 */
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Please enter email and password" });
    }

    // Find user
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    // Match password
    const isMatch = await user.matchPassword(password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid credentials" });

    const parser = new UAParser(req.headers["user-agent"]);
    const ua = parser.getResult();

    const device = `${ua.browser.name || "Browser"} on ${ua.os.name || "OS"}`;

    let location = "Unknown location";

    try {
      const geo = await axios.get(`https://ipapi.co/${ipAddress}/json/`);
      location = `${geo.data.city}, ${geo.data.region}, ${geo.data.country_name}`;
    } catch (err) {
      console.log("Geo lookup failed");
    }

    const loginTime = new Date().toLocaleString();

    var ipAddress =
      req.headers["x-forwarded-for"]?.split(",")[0] || req.socket.remoteAddress;

    if (ipAddress === "::1") ipAddress = "127.0.0.1";

    const securityUrl = `${process.env.FRONTEND_URL}/forgot-password`;

    const loginAlertHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Login Alert - FlowPOS</title>
</head>
<body style="margin:0; padding:0; background-color:#f4f6f8; font-family:Arial, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; margin:40px 0; border-radius:8px; overflow:hidden; box-shadow:0 0 10px rgba(0,0,0,0.1);">

          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(90deg,#10b981,#047857); padding:24px; text-align:center; color:#ffffff; font-size:22px; font-weight:bold;">
              FlowPOS Login Alert
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:30px; color:#333;">
              <p style="font-size:16px;">Hello,</p>

              <p style="font-size:16px;">
                We detected a new login to your <strong>FlowPOS</strong> account.
              </p>

              <table width="100%" cellpadding="0" cellspacing="0" style="margin:20px 0; font-size:14px;">
                <tr>
                  <td style="padding:8px 0; color:#555;"><strong>IP Address:</strong></td>
                  <td style="padding:8px 0;">${ipAddress}</td>
                </tr>
                <tr>
                  <td style="padding:8px 0; color:#555;"><strong>Location:</strong></td>
                  <td style="padding:8px 0;">${location}</td>
                </tr>
                <tr>
                  <td style="padding:8px 0; color:#555;"><strong>Device:</strong></td>
                  <td style="padding:8px 0;">${device}</td>
                </tr>
                <tr>
                  <td style="padding:8px 0; color:#555;"><strong>Time:</strong></td>
                  <td style="padding:8px 0;">${loginTime}</td>
                </tr>
              </table>

              <p style="font-size:14px; color:#666;">
                If this was you, no further action is required.
              </p>

              <p style="font-size:14px; color:#b91c1c;">
                If you do not recognize this login, please reset your password immediately and contact support.
              </p>

              <p style="text-align:center; margin:30px 0;">
                <a href="${securityUrl}" style="background:#10b981; color:#ffffff; text-decoration:none; padding:12px 24px; border-radius:6px; font-weight:bold; display:inline-block;">
                  Secure My Account
                </a>
              </p>

              <hr style="border:none; border-top:1px solid #eee; margin:20px 0;" />

              <p style="font-size:12px; color:#999; text-align:center;">
                This is an automated security alert from FlowPOS.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#f4f6f8; padding:16px; text-align:center; font-size:12px; color:#999;">
              &copy; ${new Date().getFullYear()} FlowPOS. All rights reserved.
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

    await sendEmail(
      user.email,
      "New Login Detected on Your FlowPOS Account",
      loginAlertHtml,
    );

    // Send response
    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      shopName: user.shopName,
      phone: user.phone,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

/**
 * @desc Get user profile (Protected)
 * @route GET /api/auth/profile
 */
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

/**
 * @desc Request password reset link
 * @route POST /api/auth/forgot-password
 */
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: "Email is required" });

    const user = await User.findOne({ email });
    if (!user) {
      // Respond success even if user missing to avoid user enumeration
      return res
        .status(200)
        .json({ message: "If this email exists, a reset link has been sent" });
    }

    // Generate token
    const resetToken = crypto.randomBytes(32).toString("hex");
    const hashedToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    // Save to user with 1 hour expiry
    user.resetPasswordToken = hashedToken;
    user.resetPasswordExpires = Date.now() + 60 * 60 * 1000;
    await user.save();

    const baseUrl = process.env.FRONTEND_URL || "http://localhost:5173";
    const resetUrl = `${baseUrl}/reset-password?token=${resetToken}&email=${encodeURIComponent(
      email,
    )}`;

    const mailSent = await sendEmail(
      email,
      "Reset your FlowPOS password",
      `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reset Your FlowPOS Password</title>
  </head>
  <body style="font-family: Arial, sans-serif; background-color: #f4f6f8; margin: 0; padding: 0;">
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <td align="center">
          <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; margin: 40px 0; border-radius: 8px; overflow: hidden; box-shadow: 0 0 10px rgba(0,0,0,0.1);">
            <!-- Header -->
            <tr>
              <td style="background: linear-gradient(90deg, #10b981, #047857); padding: 30px; text-align: center; color: #fff; font-size: 24px; font-weight: bold;">
                FlowPOS
              </td>
            </tr>

            <!-- Body -->
            <tr>
              <td style="padding: 30px; color: #333;">
                <p style="font-size: 16px;">Hello,</p>
                <p style="font-size: 16px;">
                  You requested a password reset for your FlowPOS account.
                  Click the button below to set a new password. This link is valid for <strong>1 hour</strong>.
                </p>

                <p style="text-align: center; margin: 30px 0;">
                  <a href="${resetUrl}" style="background-color: #10b981; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 6px; font-weight: bold; display: inline-block;">
                    Reset Password
                  </a>
                </p>

                <p style="font-size: 14px; color: #666;">
                  If you did not request a password reset, please ignore this email.
                </p>

                <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />

                <p style="font-size: 12px; color: #999; text-align: center;">
                  FlowPOS, developed by Praveen K R and Varsha
                </p>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="background-color: #f4f6f8; padding: 20px; text-align: center; font-size: 12px; color: #999;">
                &copy; ${new Date().getFullYear()} FlowPOS. All rights reserved.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>
  `,
    );

    if (!mailSent) {
      return res.status(500).json({ message: "Failed to send reset email" });
    }

    res.status(200).json({ message: "Reset link sent if the email exists" });
  } catch (error) {
    console.error("Forgot Password Error:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

/**
 * @desc Reset password using token
 * @route POST /api/auth/reset-password
 */
export const resetPassword = async (req, res) => {
  try {
    const { token, email, password } = req.body;
    if (!token || !email || !password) {
      return res
        .status(400)
        .json({ message: "Token, email and new password are required" });
    }

    if (!isStrongPassword(password)) {
      return res.status(400).json({
        message:
          "Password too weak. Use at least 8 characters with uppercase, lowercase, number, and symbol.",
      });
    }

    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    const user = await User.findOne({
      email,
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!user) {
      return res
        .status(400)
        .json({ message: "Invalid or expired reset token" });
    }

    user.password = password;
    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;
    await user.save();

    res
      .status(200)
      .json({ message: "Password reset successful. Please log in." });
  } catch (error) {
    console.error("Reset Password Error:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
