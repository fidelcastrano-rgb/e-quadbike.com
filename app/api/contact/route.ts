import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { firstName, lastName, email, message } = data;

    if (!firstName || !email || !message) {
      return NextResponse.json({ error: 'Required fields are missing' }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const contactSummary = `
      Contact Inquiry Details:
      Name: ${firstName} ${lastName || ''}
      Email: ${email}
      
      Message:
      ${message}
    `;

    if (process.env.SMTP_USER) {
      // 1. Send to Admin
      await transporter.sendMail({
        from: process.env.SMTP_FROM || process.env.SMTP_USER,
        to: process.env.ADMIN_EMAIL || process.env.SMTP_USER,
        subject: `[Contact Form] New submission from ${firstName} ${lastName || ''}`,
        text: `You have received a new message from e-quadbike.co.uk contact form:\n\n${contactSummary}`,
      });

      // 2. Send copy to Customer/User
      await transporter.sendMail({
        from: process.env.SMTP_FROM || process.env.SMTP_USER,
        to: email,
        subject: 'We received your message - e-quadbike.co.uk',
        text: `Hi ${firstName},\n\nThank you for reaching out to e-quadbike.co.uk!\n\nWe have received your message and our specialist team will get back to you as soon as possible.\n\nHere is a copy of your inquiry details:\n\n${contactSummary}\n\nBest regards,\ne-quadbike.co.uk Specialist Team`,
      });
    } else {
      console.log('No SMTP_USER configured. Logging contact form submission instead:');
      console.log(contactSummary);
    }

    return NextResponse.json({ success: true, smtpConfigured: !!process.env.SMTP_USER });
  } catch (error: any) {
    console.error('Contact form submission error:', error);
    return NextResponse.json({ error: 'Failed to process contact message. ' + (error.message || '') }, { status: 500 });
  }
}
