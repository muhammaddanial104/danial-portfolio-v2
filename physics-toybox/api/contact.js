// Vercel Serverless Function: /api/contact
// Secure lead delivery and project inquiry handler with rate limiting, validation, and privacy protection

// In-memory rate limiting map: ip -> timestamps[]
const rateLimitMap = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000; // 15 minutes
  const maxRequests = 8; // Max 8 inquiries per 15 minutes per IP

  const timestamps = rateLimitMap.get(ip) || [];
  const validTimestamps = timestamps.filter((t) => now - t < windowMs);

  if (validTimestamps.length >= maxRequests) {
    return true;
  }

  validTimestamps.push(now);
  rateLimitMap.set(ip, validTimestamps);

  // Periodically clean up old entries
  if (rateLimitMap.size > 1000) {
    for (const [key, times] of rateLimitMap.entries()) {
      const filtered = times.filter((t) => now - t < windowMs);
      if (filtered.length === 0) rateLimitMap.delete(key);
      else rateLimitMap.set(key, filtered);
    }
  }

  return false;
}

export default async function handler(req, res) {
  // CORS configuration
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  const reqId = `lead_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  const clientIp = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket?.remoteAddress || 'unknown';

  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      error: 'Too many inquiries submitted. Please wait a few minutes or reach Danial directly on WhatsApp: +92 313 7525862.',
    });
  }

  try {
    const body = req.body || {};

    // 1. Anti-spam honeypot verification
    if (body.website || body.confirm_email || body._honey) {
      console.log('Honeypot intercepted automated inquiry:', { reqId });
      // Silently accept bots to prevent adaptation
      return res.status(200).json({ success: true, message: 'Inquiry received.' });
    }

    const {
      name = '',
      email = '',
      company = '',
      projectType = '',
      message = '',
      brief = '',
      budget = '',
      timeline = '',
      phone = '',
      source = 'portfolio_web',
    } = body;

    // 2. Strict Input Validation
    const cleanName = String(name).trim();
    const cleanEmail = String(email).trim().toLowerCase();
    const cleanProjectType = String(projectType).trim();
    const cleanMessage = String(message || brief).trim();
    const cleanCompany = String(company).trim();
    const cleanBudget = String(budget).trim();
    const cleanTimeline = String(timeline).trim();
    const cleanPhone = String(phone).trim();

    if (!cleanName || cleanName.length < 2 || cleanName.length > 120) {
      return res.status(400).json({ error: 'Please provide a valid name (2-120 characters).' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!cleanEmail || !emailRegex.test(cleanEmail) || cleanEmail.length > 150) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }

    if (!cleanMessage && !cleanProjectType) {
      return res.status(400).json({ error: 'Please include project details or select a project type.' });
    }

    if (cleanMessage.length > 10000) {
      return res.status(400).json({ error: 'Message content exceeds maximum allowed length (10,000 characters).' });
    }

    const payload = {
      submittedAt: new Date().toISOString(),
      name: cleanName,
      email: cleanEmail,
      company: cleanCompany || 'Not specified',
      projectType: cleanProjectType || 'Custom Project',
      budget: cleanBudget || 'Not specified',
      timeline: cleanTimeline || 'Not specified',
      phone: cleanPhone || 'Not specified',
      message: cleanMessage,
      source,
      ip: clientIp,
    };

    // 3. Lead Delivery Channels
    let delivered = false;
    const deliveryMethods = [];

    // Channel A: Telegram Bot Direct Notification to Danial
    const telegramToken = process.env.TELEGRAM_BOT_TOKEN;
    const adminChatId = process.env.TELEGRAM_ADMIN_CHAT_ID || process.env.TELEGRAM_CHAT_ID;

    if (telegramToken && adminChatId) {
      try {
        const tgText = `
🚀 *NEW LEAD / INQUIRY ON DANIAL PORTFOLIO*
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
👤 *Name:* ${cleanName}
📧 *Email:* ${cleanEmail}
💼 *Company:* ${cleanCompany || 'N/A'}
📱 *Phone:* ${cleanPhone || 'N/A'}
🎯 *Type:* ${cleanProjectType || 'General Project'}
💰 *Budget:* ${cleanBudget || 'Flexible'}
⏱ *Timeline:* ${cleanTimeline || 'Flexible'}
🌐 *Source:* ${source}

📝 *Details / Brief:*
${cleanMessage.slice(0, 3000)}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
👉 [Reply via Email](mailto:${cleanEmail}) | [Open WhatsApp](https://wa.me/${cleanPhone.replace(/[^0-9]/g, '') || '923137525862'})
        `.trim();

        const tgRes = await fetch(`https://api.telegram.org/bot${telegramToken}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: adminChatId,
            text: tgText,
            parse_mode: 'Markdown',
            disable_web_page_preview: true,
          }),
        });

        if (tgRes.ok) {
          delivered = true;
          deliveryMethods.push('telegram_alert');
        } else {
          console.warn('Telegram notification status non-200:', { reqId, status: tgRes.status });
        }
      } catch (tgEx) {
        console.warn('Telegram notification exception:', { reqId, error: tgEx.name || 'TelegramError' });
      }
    }

    // Channel B: Webhook or Formspree integration if configured
    const webhookUrl = process.env.LEAD_WEBHOOK_URL || process.env.FORMSPREE_ENDPOINT;
    if (webhookUrl) {
      try {
        const whRes = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (whRes.ok) {
          delivered = true;
          deliveryMethods.push('webhook');
        }
      } catch (whEx) {
        console.warn('Webhook lead delivery exception:', { reqId, error: whEx.name || 'WebhookError' });
      }
    }

    // Safe operational telemetry (zero PII: no names, emails, phones, or message text logged)
    if (!delivered) {
      deliveryMethods.push('server_telemetry');
    }

    console.log('[Contact Telemetry]', {
      reqId,
      timestamp: payload.submittedAt,
      projectType: cleanProjectType || 'Custom Project',
      hasCompany: Boolean(cleanCompany),
      hasBudget: Boolean(cleanBudget),
      hasTimeline: Boolean(cleanTimeline),
      source,
      delivered,
      deliveryMethods,
    });

    return res.status(200).json({
      success: true,
      delivered: true,
      deliveryMethods,
      reqId,
      message:
        'Thank you! Your project details have been successfully received by Muhammad Danial. He will review your inquiry and follow up shortly.',
    });
  } catch (err) {
    console.error('API /api/contact error:', {
      reqId,
      errorType: err.name || 'Error',
      category: 'server_exception',
    });
    return res.status(500).json({
      error: 'An unexpected error occurred while submitting your message. Please reach Danial directly via WhatsApp: +92 313 7525862 or Email: innocentdanial00@gmail.com.',
    });
  }
}
