import nodemailer from 'nodemailer';

let transporter = null;

function getTransporter() {
  if (!transporter) {
    const host = process.env.EMAIL_HOST || 'smtp.gmail.com';
    const port = Number(process.env.EMAIL_PORT || 465);
    const secure = process.env.EMAIL_SECURE !== undefined
      ? process.env.EMAIL_SECURE === 'true'
      : port === 465;

    transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      connectionTimeout: 5000,
      greetingTimeout: 5000,
      socketTimeout: 8000,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
  }
  return transporter;
}

function getFromAddress() {
  return process.env.EMAIL_FROM || `"Eathamozhi Masjid" <${process.env.EMAIL_USER}>`;
}

/**
 * Send an email via configured EMAIL_WEBHOOK_URL with EMAIL_WEBHOOK_SECRET.
 */
async function sendViaWebhook({ to, subject, html, otp }) {
  const webhookUrl = (process.env.EMAIL_WEBHOOK_URL || '').trim();
  if (!webhookUrl) return false;

  const secret = process.env.EMAIL_WEBHOOK_SECRET || '';
  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-webhook-secret': secret,
      Authorization: `Bearer ${secret}`
    },
    body: JSON.stringify({ to, subject, html, otp, secret })
  });

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`Email webhook failed (${response.status}): ${text}`);
  }

  const data = await response.json().catch(() => ({}));
  if (data.error) {
    throw new Error(`Email webhook error: ${data.error}`);
  }
  return true;
}

/**
 * Send a 6-digit OTP email using EMAIL_WEBHOOK_URL first, falling back to Gmail SMTP.
 */
export async function sendOtpEmail(toEmail, otp, contextLabel = 'Verification') {
  const subject = `Your ${contextLabel} OTP - Eathamozhi Masjid`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; border: 1px solid #d4af37; border-radius: 12px; overflow: hidden;">
      <div style="background-color: #0b3d2e; color: #ffffff; padding: 20px 24px;">
        <h2 style="margin: 0; font-size: 20px;">Eathamozhi Jumu'ah Masjid</h2>
        <p style="margin: 4px 0 0; font-size: 13px; color: #f3d27a;">${contextLabel}</p>
      </div>
      <div style="padding: 24px; background-color: #ffffff; color: #1e293b;">
        <p style="margin-top: 0;">Assalamu Alaikum,</p>
        <p>Use the following One-Time Password (OTP) for <strong>${contextLabel}</strong>:</p>
        <div style="margin: 20px 0; padding: 14px; background-color: #fdfbf7; border: 1px dashed #d4af37; border-radius: 8px; text-align: center;">
          <span style="font-size: 28px; font-weight: bold; letter-spacing: 6px; color: #0b3d2e;">${otp}</span>
        </div>
        <p style="font-size: 13px; color: #64748b;">This OTP is valid for <strong>5 minutes</strong>. Do not share this code with anyone.</p>
      </div>
    </div>
  `;

  try {
    if ((process.env.EMAIL_WEBHOOK_URL || '').trim()) {
      try {
        await sendViaWebhook({ to: toEmail, subject, html, otp });
        return;
      } catch (webhookErr) {
        console.warn('Email webhook failed, falling back to SMTP:', webhookErr.message);
      }
    }

    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      const mailer = getTransporter();
      return await Promise.race([
        mailer.sendMail({
          from: getFromAddress(),
          to: toEmail,
          subject,
          html
        }),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error('SMTP connection timed out (blocked by host). Please configure EMAIL_WEBHOOK_URL.')), 7000)
        )
      ]);
    }

    throw new Error('No working email delivery method configured');
  } catch (err) {
    if (process.env.ALLOW_DEV_EMAIL_FALLBACK === 'true' && process.env.NODE_ENV !== 'production') {
      console.warn(`[DEV EMAIL FALLBACK] OTP for ${toEmail} (${contextLabel}): ${otp}`);
      return;
    }
    throw err;
  }
}

/**
 * Send a 6-digit OTP email exclusively for Gallery access/management.
 */
export async function sendGalleryOtpEmail(toEmail, otp) {
  return sendOtpEmail(toEmail, otp, 'Masjid Photo Gallery Verification');
}

/**
 * Broadcast a newly created announcement/notification to all website subscribers.
 */
export async function sendAnnouncementToSubscribers(subscribers, announcement) {
  if (!subscribers || subscribers.length === 0) {
    return { sent: 0, failed: 0 };
  }

  const mailer = getTransporter();
  const tasks = subscribers.map((sub) => {
    const isTamil = sub.language === 'ta';
    const categoryText = isTamil
      ? (announcement.category?.ta || announcement.category?.en || 'அறிவிப்பு')
      : (announcement.category?.en || 'Announcement');
    const titleText = isTamil
      ? (announcement.title?.ta || announcement.title?.en)
      : announcement.title?.en;
    const messageText = isTamil
      ? (announcement.message?.ta || announcement.message?.en)
      : announcement.message?.en;

    const mailOptions = {
      from: getFromAddress(),
      to: sub.email,
      subject: `[${categoryText}] ${titleText}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; border: 1px solid #d4af37; border-radius: 12px; overflow: hidden;">
          <div style="background-color: #064e3b; color: #ffffff; padding: 20px 24px;">
            <h2 style="margin: 0; font-size: 20px;">Eathamozhi Jumu'ah Masjid</h2>
            <p style="margin: 4px 0 0; font-size: 13px; color: #f3d27a;">${categoryText}</p>
          </div>
          <div style="padding: 24px; background-color: #ffffff; color: #1e293b;">
            <p style="margin-top: 0;">${sub.name ? `Assalamu Alaikum ${sub.name},` : 'Assalamu Alaikum,'}</p>
            <h3 style="color: #064e3b; margin-bottom: 12px;">${titleText}</h3>
            <p style="line-height: 1.6; color: #334155;">${messageText}</p>
            <div style="margin-top: 20px;">
              <a href="${process.env.CLIENT_URL || process.env.FRONTEND_URL || 'https://masjid-ety.vercel.app'}/announcements" style="display: inline-block; padding: 10px 18px; background-color: #064e3b; color: #ffffff; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 13px;">
                View Announcements
              </a>
            </div>
            <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b;">
              You are receiving this email because you subscribed to Eathamozhi Masjid updates.
            </div>
          </div>
        </div>
      `
    };

    return mailer.sendMail(mailOptions);
  });

  const results = await Promise.allSettled(tasks);
  const sent = results.filter((r) => r.status === 'fulfilled').length;
  const failed = results.length - sent;
  return { sent, failed };
}
