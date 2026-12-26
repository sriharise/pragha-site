import type { Handler, HandlerEvent } from "@netlify/functions";
import { Resend } from 'resend';

const handler: Handler = async (event: HandlerEvent) => {
  const resendApiKey = process.env.RESEND_API_KEY;
  const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY;

  if (!resendApiKey) {
    console.error('Missing RESEND_API_KEY environment variable.');
    return {
      statusCode: 500,
      body: JSON.stringify({
        message: 'Email service is not configured. Please set RESEND_API_KEY.',
      }),
    };
  }

  if (!recaptchaSecret) {
    console.error('Missing RECAPTCHA_SECRET_KEY environment variable.');
    return {
      statusCode: 500,
      body: JSON.stringify({
        message: 'reCAPTCHA secret is not configured. Please set RECAPTCHA_SECRET_KEY.',
      }),
    };
  }

  const resend = new Resend(resendApiKey);

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ message: 'Method Not Allowed' }) };
  }

  try {
    const body = JSON.parse(event.body || '{}');
    const { name, email, message, recaptchaToken } = body;

    if (!recaptchaToken) {
      return { statusCode: 400, body: JSON.stringify({ message: 'reCAPTCHA token is missing.' }) };
    }

    const recaptchaResponse = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `secret=${recaptchaSecret}&response=${recaptchaToken}`,
    });
    
    const recaptchaData = await recaptchaResponse.json();

    if (!recaptchaData.success) {
      return { statusCode: 400, body: JSON.stringify({ message: 'reCAPTCHA verification failed.' }) };
    }
    if (!name || !email || !message) {
      return { statusCode: 400, body: JSON.stringify({ message: 'Missing required fields' }) };
    }

    const { error } = await resend.emails.send({
      from: 'Pragha Organics Website <contact@emails.pragha.in>',
      to: 'praghaorganics@gmail.com',
      subject: `New Enquiry from ${name}`,
      replyTo: email,
      html: `
        <p>You have a new contact form submission:</p>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });

    if (error) {
      console.error({ message: "Resend API Error", error });
      return {
        statusCode: 500,
        body: JSON.stringify({ message: error.message || 'Failed to send email.' }),
      };
    }

    return { statusCode: 200, body: JSON.stringify({ message: 'Message sent successfully!' }) };

  } catch (error) {
    console.error("General function error:", error);
    return { statusCode: 500, body: JSON.stringify({ message: 'An unexpected error occurred.' }) };
  }
};

export { handler };
