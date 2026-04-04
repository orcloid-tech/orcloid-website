import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

// Simple in-memory rate limiter: max 3 submissions per IP per 10 minutes
const rateLimit = new Map();
const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 3;

function checkRateLimit(ip) {
    const now = Date.now();
    const record = rateLimit.get(ip);

    if (!record) {
        rateLimit.set(ip, { count: 1, windowStart: now });
        return true;
    }

    if (now - record.windowStart > RATE_WINDOW_MS) {
        rateLimit.set(ip, { count: 1, windowStart: now });
        return true;
    }

    if (record.count >= MAX_REQUESTS) {
        return false;
    }

    record.count += 1;
    return true;
}

// Clean up old rate limit entries every hour
setInterval(() => {
    const now = Date.now();
    for (const [ip, record] of rateLimit.entries()) {
        if (now - record.windowStart > RATE_WINDOW_MS) {
            rateLimit.delete(ip);
        }
    }
}, 60 * 60 * 1000);

export async function POST(req) {
    try {
        // Rate limiting
        const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
            || req.headers.get('x-real-ip')
            || 'unknown';

        if (!checkRateLimit(ip)) {
            return new Response(JSON.stringify({ error: 'Too many requests. Please try again later.' }), {
                status: 429,
                headers: { 'Content-Type': 'application/json' },
            });
        }

        const { firstName, lastName, email, message, website } = await req.json();

        // Honeypot check — real users never fill this field
        if (website && website.trim() !== '') {
            // Silently succeed to not reveal detection to bots
            return new Response(JSON.stringify({ message: 'Email sent successfully' }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' },
            });
        }

        // Basic field validation
        if (!firstName || !email || !message) {
            return new Response(JSON.stringify({ error: 'Missing required fields' }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' },
            });
        }

        // Email format validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return new Response(JSON.stringify({ error: 'Invalid email address' }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' },
            });
        }

        // Length validation to prevent abuse
        if (message.length > 5000 || firstName.length > 100 || lastName.length > 100) {
            return new Response(JSON.stringify({ error: 'Input exceeds maximum allowed length' }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' },
            });
        }

        const senderFrom = process.env.CONTACT_SENDER_EMAIL
            ? `ORCLOID Contact Form <${process.env.CONTACT_SENDER_EMAIL}>`
            : 'ORCLOID Contact Form <onboarding@resend.dev>';

        const { data, error } = await resend.emails.send({
            from: senderFrom,
            to: [process.env.CONTACT_RECIPIENT_EMAIL],
            subject: `New Contact Form Submission from ${firstName} ${lastName}`,
            replyTo: email,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f9fafb; border-radius: 8px;">
                    <h2 style="color: #0f172a; border-bottom: 2px solid #2DD4BF; padding-bottom: 10px;">New Contact Message</h2>
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                            <td style="padding: 8px 0; font-weight: bold; color: #475569; width: 120px;">Name:</td>
                            <td style="padding: 8px 0; color: #0f172a;">${firstName} ${lastName}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; font-weight: bold; color: #475569;">Email:</td>
                            <td style="padding: 8px 0; color: #0f172a;"><a href="mailto:${email}" style="color: #2DD4BF;">${email}</a></td>
                        </tr>
                    </table>
                    <div style="margin-top: 20px;">
                        <p style="font-weight: bold; color: #475569; margin-bottom: 8px;">Message:</p>
                        <div style="background: #ffffff; padding: 16px; border-radius: 6px; border-left: 4px solid #2DD4BF; color: #0f172a; line-height: 1.6;">
                            ${message.replace(/\n/g, '<br>')}
                        </div>
                    </div>
                    <p style="margin-top: 20px; font-size: 0.85rem; color: #94a3b8;">Sent from orcloid.com contact form</p>
                </div>
            `,
        });

        if (error) {
            console.error('Resend Error:', error);
            return new Response(JSON.stringify({ error: error.message }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' },
            });
        }

        return new Response(JSON.stringify({ message: 'Email sent successfully', id: data.id }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
        });
    } catch (err) {
        console.error('API Error:', err);
        return new Response(JSON.stringify({ error: 'Internal Server Error' }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' },
        });
    }
}
