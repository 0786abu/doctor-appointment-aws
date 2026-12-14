const OTPVerification = ({ name, otpCode }) => `
<div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: auto; background-color: #ffffff; border: 1px solid #eaeaea; border-radius: 8px; overflow: hidden;">
  <!-- Header / Branding -->
  <div style="background-color: #2d89ef; color: white; padding: 20px; text-align: center;">
    <h1 style="margin: 0; font-size: 24px;">Medicare</h1>
    <p style="margin: 5px 0 0; font-size: 14px;">Secure | Trusted | Professional</p>
  </div>
  
  <!-- Body Content -->
  <div style="padding: 25px;">
    <h2 style="color: #2c3e50; font-size: 22px;">🔐 One-Time Password (OTP) Verification</h2>
    
    <p style="font-size: 16px; color: #333;">
      Hello ${name},
    </p>

    <p style="font-size: 15px; color: #444;">
      We received a request to verify your identity on the <strong>Medicare Platform</strong>. Use the following one-time password (OTP) to proceed. For your security, this code will expire in <strong>10 minutes</strong>.
    </p>

    <!-- OTP Code -->
    <div style="text-align: center; margin: 30px 0;">
      <div style="display: inline-block; padding: 15px 30px; font-size: 28px; font-weight: bold; color: #2d89ef; background-color: #f0f7ff; border-radius: 6px; border: 2px dashed #2d89ef;">
        ${otpCode}
      </div>
    </div>

    <p style="font-size: 15px; color: #555;">
      Please <strong>do not share this code</strong> with anyone, including Medicare staff. If you did not request this, kindly ignore this email or contact us immediately.
    </p>
  </div>

  <!-- Footer -->
  <div style="background-color: #f8f8f8; padding: 20px; text-align: center; font-size: 13px; color: #888;">
    <p style="margin: 0;">Need help? Contact us at <a href="mailto:support@medicare.com" style="color: #2d89ef;">support@medicare.com</a></p>
    <p style="margin: 5px 0 0;">&copy; ${new Date().getFullYear()} Medicare Platform. All rights reserved.</p>
  </div>
</div>
`;

const BannedProfileTemplate = (doctorName) => `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; background-color: #fff4f4; border: 1px solid #ffcaca;">
  <h2 style="color: #c0392b;">⚠️ Profile Temporarily Deactivated</h2>
  <p style="font-size: 15px; color: #333;">
    Dear Dr. ${doctorName},
  </p>
  <p style="font-size: 15px; color: #333;">
    We would like to inform you that your Medicare profile has been <strong style="color: #c0392b;">temporarily de-launched</strong> due to some unusual or suspicious activity associated with your account.
  </p>
  <p style="font-size: 15px; color: #333;">
    As a precautionary measure and to maintain the integrity of our platform, your public profile is currently not visible to patients.
  </p>
  <p style="font-size: 15px; color: #333;">
    If you believe this was a mistake or would like to resolve the issue, please contact our support team immediately. We are here to help you get back online as soon as possible.
  </p>
  <p style="text-align: center; margin: 30px 0;">
    <a href="abubakar77a9@gmail.com" style="background-color: #e74c3c; color: white; padding: 12px 20px; text-decoration: none; border-radius: 5px; font-weight: bold;">
      📧 Contact Support
    </a>
  </p>
  <p style="font-size: 14px; color: #555;">
    We appreciate your cooperation and understanding. Thank you for being a part of Medicare.
  </p>
  <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
  <p style="font-size: 12px; color: #999;">
    This is an automated message. Please do not reply directly. For assistance, reach out to <a href="abubakar77a9@gmail.com">abubakar77a9@gmail.com</a>.
  </p>
</div>
`;

const ProfileReactivatedTemplate = (doctorName,doctorid) => `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; background-color: #f4fff4; border: 1px solid #caffca;">
  <h2 style="color: #27ae60;">✅ Profile Reactivated Successfully</h2>
  <p style="font-size: 15px; color: #333;">
    Dear Dr. ${doctorName},
  </p>
  <p style="font-size: 15px; color: #333;">
    We are pleased to inform you that your Medicare profile has been <strong style="color: #27ae60;">successfully reactivated</strong>.
  </p>
  <p style="font-size: 15px; color: #333;">
    After carefully reviewing your appeal, our team has accepted your request and restored your account's visibility. You are now once again available on the platform to offer your services to patients.
  </p>
  <p style="font-size: 15px; color: #333;">
    All your data and previous activity remain unchanged. We appreciate your patience and your commitment to upholding the standards of the Medicare community.
  </p>
  <p style="color: #e67e22; font-size: 15px; font-weight: bold; margin-top: 25px;">
    ⚠️ Note: If any patient reports your profile again, your account will be <span style="color: #c0392b;">permanently deleted</span> without further notice.
  </p>
  <p style="text-align: center; margin: 30px 0;">
    <a href="mailto:support@medicare.com" style="background-color: #2ecc71; color: white; padding: 12px 20px; text-decoration: none; border-radius: 5px; font-weight: bold;">
      🙌 Start Serving Patients
    </a>
  </p>
  <p style="font-size: 14px; color: #555;">
    Welcome back, and thank you for being a valued member of the Medicare platform.
  </p>
  <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
  <p style="font-size: 12px; color: #999;">
    This is an automated message. If you have any questions or concerns, feel free to reach us at <a href="mailto:support@medicare.com">support@medicare.com</a>.
  </p>
</div>
`;

const DoctorLaunched = (doctorName,doctorid)=> `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; background-color: #f8f8f8; border: 1px solid #e0e0e0;">
  <h2 style="color: #2c3e50;">🎉 Welcome to Medicare Platform!</h2>
  <p style="font-size: 15px; color: #333;">
    Dear Dr. ${doctorName || "Doctor"},
  </p>
  <p style="font-size: 15px; color: #333;">
    Congratulations! Your profile has been <strong style="color: #27ae60;">successfully launched</strong> on the Medicare platform. You are now visible to patients and can start offering your services online.
  </p>
  <p style="font-size: 15px; color: #333;">
    You can log in to your account, manage your profile, and connect with patients looking for quality care.
  </p>
  <p style="text-align: center; margin: 30px 0;">
    <a href="http://localhost:5173/doctor_detail/${doctorid}" target="_blank" style="background-color: #2d89ef; color: white; padding: 12px 20px; text-decoration: none; border-radius: 5px; font-weight: bold;">
      🔗 View Your Public Profile
    </a>
  </p>
  <p style="font-size: 14px; color: #555;">
    Thank you for joining us. We look forward to helping you grow your practice and reach more patients.
  </p>
  <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
  <p style="font-size: 12px; color: #999;">
    This is an automated email. Please do not reply directly to this message. For any support, contact our team at <a href="mailto:support@medicare.com">support@medicare.com</a>.
  </p>
</div>
`

const ForgotPasswordTemplate = ( name, resetLink ) => `
<div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: auto; background-color: #ffffff; border: 1px solid #eaeaea; border-radius: 8px; overflow: hidden;">
  <!-- Header -->
  <div style="background-color: #2d89ef; color: white; padding: 20px; text-align: center;">
    <h1 style="margin: 0; font-size: 24px;">Medicare</h1>
    <p style="margin: 5px 0 0; font-size: 14px;">Secure | Trusted | Professional</p>
  </div>

  <!-- Body -->
  <div style="padding: 25px;">
    <h2 style="color: #2c3e50; font-size: 22px;">🔒 Password Reset Request</h2>
    
    <p style="font-size: 16px; color: #333;">Hello ${name},</p>

    <p style="font-size: 15px; color: #444;">
      We received a request to reset your password for your <strong>Medicare account</strong>.
    </p>

    <p style="font-size: 15px; color: #444;">
      To reset your password, click the button below. This link will expire in <strong>30 minutes</strong> for your security.
    </p>

    <!-- Reset Button -->
    <div style="text-align: center; margin: 30px 0;">
      <a href="${resetLink}" style="background-color: #2d89ef; color: white; padding: 14px 28px; text-decoration: none; border-radius: 6px; font-size: 16px;">
        🔁 Reset Password
      </a>
    </div>

    <p style="font-size: 15px; color: #555;">
      If you did not request this password reset, you can safely ignore this email.
    </p>
  </div>

  <!-- Footer -->
  <div style="background-color: #f8f8f8; padding: 20px; text-align: center; font-size: 13px; color: #888;">
    <p style="margin: 0;">Need help? Contact us at <a href="mailto:support@medicare.com" style="color: #2d89ef;">support@medicare.com</a></p>
    <p style="margin: 5px 0 0;">&copy; ${new Date().getFullYear()} Medicare Platform. All rights reserved.</p>
  </div>
</div>
`;


export { OTPVerification, BannedProfileTemplate,ProfileReactivatedTemplate,DoctorLaunched,ForgotPasswordTemplate };
