import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT || 587),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendVerificationEmail = async (email: string, name: string) => {
  const mail = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'Verify your email for GKByRK',
    html: `<p>Hi ${name},</p><p>Welcome to GKByRK. Click <a href="${process.env.FRONTEND_URL}/verify-email?email=${encodeURIComponent(email)}">here</a> to verify your account.</p>`,
  };
  await transporter.sendMail(mail);
};

export const sendResetPasswordEmail = async (email: string, name: string) => {
  const mail = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'Reset your GKByRK password',
    html: `<p>Hi ${name},</p><p>Click <a href="${process.env.FRONTEND_URL}/reset-password?email=${encodeURIComponent(email)}">here</a> to reset your password.</p>`,
  };
  await transporter.sendMail(mail);
};
