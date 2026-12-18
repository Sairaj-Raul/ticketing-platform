import nodemailer from "nodemailer";
import { env } from "./env";

export const mailer = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: env.SMTP_PORT,
  auth: env.SMTP_USER
    ? { user: env.SMTP_USER, pass: env.SMTP_PASS }
    : undefined,
});

export async function sendOtpMail(to: string, otp: string) {
  await mailer.sendMail({
    from: env.MAIL_FROM,
    to,
    subject: "Your login code",
    text: `Your OTP is ${otp}. It expires in ${env.OTP_TTL_SECONDS / 60} minutes.`,
  });
}
