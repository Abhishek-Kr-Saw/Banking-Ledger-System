const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    type: 'OAuth2',
    user: process.env.EMAIL_USER,
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
    refreshToken: process.env.REFRESH_TOKEN,
  },
});

// Verify the connection configuration
transporter.verify((error, success) => {
  if (error) {
    console.error('Error connecting to email server:', error);
  } else {
    console.log('Email server is ready to send messages');
  }
});


// Function to send email
const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"Backend Ledger System" <${process.env.EMAIL_USER}>`, // sender address
      to, // list of receivers
      subject, // Subject line
      text, // plain text body
      html, // html body
    });

    console.log('Message sent: %s', info.messageId);
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error('Error sending email:', error);
  }
};


async function sendRegistrationEmail(userEmail, name) {
    const subject = "Welcome to Backend Ledger Bank – Account Successfully Created";

    const text = `Dear ${name},

We are pleased to inform you that your account with Backend Ledger Bank has been successfully created.

You can now securely access our services and manage your transactions with ease.

If you did not initiate this registration, please contact our support team immediately.

Thank you for choosing Backend Ledger Bank.

Warm regards,  
Backend Ledger Bank  
Customer Support Team`;

    const html = `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
            <h2 style="color: #2c3e50;">Backend Ledger Bank</h2>
            <p>Dear ${name},</p>

            <p>We are pleased to inform you that your account has been <strong>successfully created</strong>.</p>

            <p>You can now securely access our banking services and manage your transactions with ease.</p>

            <p style="background-color: #f8f9fa; padding: 10px; border-left: 4px solid #007bff;">
                <strong>Security Notice:</strong><br>
                If you did not initiate this registration, please contact our support team immediately.
            </p>

            <p>Thank you for choosing <strong>Backend Ledger Bank</strong>.</p>

            <p>Warm regards,<br>
            <strong>Backend Ledger Bank</strong><br>
            Customer Support Team</p>

            <hr>
            <small style="color: gray;">
                This is an automated email. Please do not reply to this message.
            </small>
        </div>
    `;

    await sendEmail(userEmail, subject, text, html);
}

async function sendTransactionEmail(userEmail, name, amount, toAccount) {
    const subject = 'Transaction Confirmation';

    const text = `Dear ${name},

We are pleased to inform you that your transaction has been successfully completed.

Transaction Details:
- Amount: $${amount}
- Recipient Account: ${toAccount}

If you did not authorize this transaction, please contact our support team immediately.

Thank you for choosing our services.

Regards,  
Backend Ledger Team`;

    const html = `
        <p>Dear ${name},</p>

        <p>We are pleased to inform you that your transaction has been 
        <strong>successfully completed</strong>.</p>

        <p><strong>Transaction Details:</strong></p>
        <ul>
            <li><strong>Amount:</strong> $${amount}</li>
            <li><strong>Recipient Account:</strong> ${toAccount}</li>
        </ul>

        <p>If you did not authorize this transaction, please contact our support team immediately.</p>

        <p>Thank you for choosing our services.</p>

        <p>Regards,<br><strong>Backend Ledger Team</strong></p>
    `;

    await sendEmail(userEmail, subject, text, html);
}


async function sendTransactionFailureEmail(userEmail, name, amount, toAccount) {
    const subject = 'Transaction Failed Notification';

    const text = `Dear ${name},

We regret to inform you that your transaction of $${amount} to account ${toAccount} could not be completed.

This may be due to insufficient balance, network issues, or temporary service disruptions. Please verify your details and try again.

If the issue persists, feel free to contact our support team.

Regards,  
Backend Ledger Team`;

    const html = `
        <p>Dear ${name},</p>

        <p>We regret to inform you that your transaction of 
        <strong>$${amount}</strong> to account 
        <strong>${toAccount}</strong> could not be completed.</p>

        <p>This may be due to insufficient balance, network issues, or temporary service disruptions. Please verify your details and try again.</p>

        <p>If the issue persists, please contact our support team.</p>

        <p>Regards,<br><strong>Backend Ledger Team</strong></p>
    `;

    await sendEmail(userEmail, subject, text, html);
}


module.exports = {
    sendRegistrationEmail,
    sendTransactionEmail,
    sendTransactionFailureEmail
};