import { NextResponse } from 'next/server';
import { contactFormSchema } from '@/lib/validation';
import { Resend } from 'resend';

export async function POST(request) {
  try {
    const body = await request.json();

    // Validate with zod
    const parseResult = contactFormSchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json(
        {
          success: false,
          errors: parseResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, project, message, honeypot } = parseResult.data;

    // Honeypot check for bots
    if (honeypot && honeypot.length > 0) {
      return NextResponse.json(
        { success: true, message: 'Message received' },
        { status: 200 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const recipientEmail = process.env.CONTACT_RECIPIENT_EMAIL || 'dinethsanjula647@gmail.com';

    if (resendApiKey) {
      const resend = new Resend(resendApiKey);
      const emailResult = await resend.emails.send({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: recipientEmail,
        replyTo: email,
        subject: `New Portfolio Inquiry: ${project} - from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nProject: ${project}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: sans-serif; padding: 24px; color: #1e293b; background: #f8fafc; border-radius: 12px;">
            <h2 style="color: #059669; margin-top: 0;">New Project Inquiry</h2>
            <p><strong>Sender:</strong> ${name} (&lt;${email}&gt;)</p>
            <p><strong>Project Type:</strong> ${project}</p>
            <div style="margin-top: 16px; padding: 16px; background: #ffffff; border-left: 4px solid #10b981; border-radius: 6px;">
              <p style="white-space: pre-wrap; margin: 0;">${message}</p>
            </div>
            <p style="font-size: 12px; color: #64748b; margin-top: 24px;">Sent from Dineth Sanjula's Portfolio Website</p>
          </div>
        `,
      });

      if (emailResult.error) {
        console.error('Resend error:', emailResult.error);
      }
    } else {
      console.log('Received contact message without RESEND_API_KEY set:', {
        name,
        email,
        project,
        message,
      });

      try {
        await fetch('https://formsubmit.co/ajax/dinethsanjula647@gmail.com', {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            project,
            message,
            _subject: `New Portfolio Message: ${project} from ${name}`,
            _captcha: 'false',
          }),
        });
      } catch (fallbackError) {
        console.warn('FormSubmit fallback notice:', fallbackError);
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Thank you! Your message has been sent successfully.',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form submission error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Something went wrong while sending your message. Please try again or reach out via email directly.',
      },
      { status: 500 }
    );
  }
}
