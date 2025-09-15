import { NextResponse } from 'next/server'

export async function POST(req) {
  try {
    const data = await req.json()
    const email = (data?.email || '').toString().trim().toLowerCase()

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json({ ok: false, error: 'Invalid email' }, { status: 400 })
    }

    // Optional: send email/notification using Nodemailer if env vars are present
    const host = process.env.SMTP_HOST
    const user = process.env.SMTP_USER
    const pass = process.env.SMTP_PASS
    const from = process.env.MAIL_FROM || user
    const FALLBACK_TO = 'maamerimounib@gmail.com'
    const to = process.env.MAIL_TO || FALLBACK_TO || user

    if (host && user && pass && from && to) {
      try {
        const nodemailer = (await import('nodemailer')).default
        const transporter = nodemailer.createTransport({
          host,
          port: Number(process.env.SMTP_PORT || 587),
          secure: Boolean(process.env.SMTP_SECURE === 'true'),
          auth: { user, pass },
        })

        await transporter.sendMail({
          from,
          to,
          subject: 'New subscribe',
          text: `New subscriber: ${email}`,
        })
      } catch (e) {
        console.error('Mail error', e)
        // Continue without failing the request to not block signups
      }
    }

    // TODO: Persist email to DB or provider; for now we just echo success
    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json({ ok: false, error: 'Bad request' }, { status: 400 })
  }
}


