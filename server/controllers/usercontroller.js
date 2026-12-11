const nodemailer = require('nodemailer');
require('dotenv').config();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const sendmail = async (req, res) => {
    const rawName = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const rawEmail = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
    const rawSubject = typeof req.body?.subject === 'string' ? req.body.subject.trim() : '';
    const rawMessage =
        typeof req.body?.question === 'string'
            ? req.body.question.trim()
            : typeof req.body?.message === 'string'
              ? req.body.message.trim()
              : '';

    if (!rawName || !rawEmail || !rawMessage) {
        return res.status(400).json({ error: 'Name, email, and message are required.' });
    }

    if (!EMAIL_PATTERN.test(rawEmail)) {
        return res.status(400).json({ error: 'Please provide a valid email address.' });
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        return res.status(503).json({ error: 'Email service is not configured on the server.' });
    }

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });

    const mailSubject = rawSubject
        ? `${rawSubject} — Contact Form (${rawName})`
        : `Contact Form Submission from ${rawName}`;

    const mailOptions = {
        from: process.env.EMAIL_USER,
        replyTo: rawEmail,
        to: process.env.EMAIL_USER,
        subject: mailSubject,
        text: `You have a new contact form submission:\n\nName: ${rawName}\nEmail: ${rawEmail}\nSubject: ${rawSubject || 'General Inquiry'}\nMessage:\n${rawMessage}`,
    };

    try {
        await transporter.sendMail(mailOptions);
        return res.status(200).json({ message: 'Email sent successfully!' });
    } catch (error) {
        console.error('Error sending email:', error);
        return res.status(500).json({ error: 'Failed to send email' });
    }
};

module.exports = { sendmail };
