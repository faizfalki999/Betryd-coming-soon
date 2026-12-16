import { neon } from '@neondatabase/serverless';
import { Resend } from 'resend';
import { welcomeEmail } from '../lib/welcome-email.js';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  // Only accept POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Method Not Allowed. Please use POST.',
    });
  }

  // Check DATABASE_URL environment variable
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    console.error('DATABASE_URL is missing in environment variables.');
    return res.status(500).json({
      success: false,
      message: 'Server configuration error: DATABASE_URL is not configured.',
    });
  }

  // Parse request body
  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }

  const { name, email } = body || {};

  // Validate required email
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address.',
    });
  }

  const trimmedEmail = email.trim();
  const trimmedName = name ? String(name).trim() : '';

  try {
    const sql = neon(databaseUrl);

    // Ensure signups table exists
    await sql`
      CREATE TABLE IF NOT EXISTS signups (
        id SERIAL PRIMARY KEY,
        name TEXT,
        email TEXT UNIQUE NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
    `;

    // Insert new signup row into signups table
    await sql`
      INSERT INTO signups (name, email, created_at)
      VALUES (${trimmedName}, ${trimmedEmail}, NOW());
    `;

    // Send welcome email via Resend in its own try/catch to avoid blocking signup
    try {
      const { subject, html, text } = welcomeEmail({ name: trimmedName });
      // Resend reports a refused email in `error` rather than throwing
      const { data, error } = await resend.emails.send({
        from: 'Betryd Studio <support@betryd.com>',
        to: trimmedEmail,
        replyTo: 'support@betryd.com',
        // Mailbox providers trust senders that offer a one-click unsubscribe
        headers: {
          'List-Unsubscribe': '<mailto:support@betryd.com?subject=Unsubscribe>',
        },
        subject,
        html,
        text,
      });
      if (error) console.error('Resend refused the welcome email:', JSON.stringify(error));
      else console.log('Welcome email accepted by Resend:', data?.id);
    } catch (emailError) {
      console.error('Resend email error:', emailError);
    }

    return res.status(200).json({
      success: true,
      message: 'Successfully subscribed to Betryd Early Access!',
    });
  } catch (error) {
    console.error('Database insertion error:', error);

    // Handle duplicate email error (Postgres code 23505 or unique constraint error message)
    if (
      error?.code === '23505' ||
      (error?.message && error.message.toLowerCase().includes('unique')) ||
      (error?.message && error.message.toLowerCase().includes('duplicate'))
    ) {
      return res.status(400).json({
        success: false,
        message: 'This email is already registered for early access!',
      });
    }

    return res.status(500).json({
      success: false,
      message: error?.message || 'Failed to save subscription to database.',
    });
  }
}
