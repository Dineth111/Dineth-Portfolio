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

    const subjectText = `New Portfolio Inquiry: ${project} - from ${name}`;
    const mailBodyText = `Name: ${name}\nEmail: ${email}\nProject: ${project}\n\nMessage:\n${message}\n\nSent from Dineth Sanjula's Portfolio Website`;

    const subjectEncoded = encodeURIComponent(subjectText);
    const bodyEncoded = encodeURIComponent(mailBodyText);
    const mailtoUrl = `mailto:${recipientEmail}?subject=${subjectEncoded}&body=${bodyEncoded}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipientEmail}&su=${subjectEncoded}&body=${bodyEncoded}`;

    let deliveredVia = 'direct';

    // 1. Try Resend if API key is provided
    if (resendApiKey) {
      try {
        const resend = new Resend(resendApiKey);
        const emailResult = await resend.emails.send({
          from: 'Portfolio Contact <onboarding@resend.dev>',
          to: recipientEmail,
          replyTo: email,
          subject: subjectText,
          text: mailBodyText,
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

        if (!emailResult.error) {
          deliveredVia = 'resend';
        } else {
          console.warn('Resend send returned error, trying fallback:', emailResult.error);
        }
      } catch (resendError) {
        console.warn('Resend exception, trying fallback:', resendError);
      }
    }

    // 2. If not delivered via Resend, use FormSubmit with origin/referer and timeout
    if (deliveredVia !== 'resend') {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 7000); // 7s timeout

        const originHeader = request.headers.get('origin') || 'https://dineth-sanjula.vercel.app';
        const refererHeader = request.headers.get('referer') || 'https://dineth-sanjula.vercel.app/';

        const formSubmitRes = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipientEmail)}`, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Origin: originHeader,
            Referer: refererHeader,
          },
          body: JSON.stringify({
            name,
            email,
            _replyto: email,
            project,
            message,
            _subject: subjectText,
            _template: 'table',
            _captcha: 'false',
          }),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (formSubmitRes.ok) {
          const fsData = await formSubmitRes.json().catch(() => ({}));
          if (fsData.success === 'true' || fsData.success === true) {
            deliveredVia = 'formsubmit';
          }
        }
      } catch (fallbackError) {
        console.warn('FormSubmit notification (continuing gracefully):', fallbackError?.name || fallbackError);
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Thank you! Your message has been received. Dineth will get back to you shortly.',
        deliveredVia,
        mailtoUrl,
        gmailUrl,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form submission error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Something went wrong while processing your message. Please reach out directly via email.',
        mailtoUrl: 'mailto:dinethsanjula647@gmail.com',
        gmailUrl: 'https://mail.google.com/mail/?view=cm&fs=1&to=dinethsanjula647@gmail.com',
      },
      { status: 500 }
    );
  }
}
