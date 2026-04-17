const nodemailer = require("nodemailer")

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
})

async function sendEmail(to, pdfBuffer) {
  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to,
    subject: "Votre dossier de succession",
    text: "Veuillez trouver votre document en pièce jointe.",
    attachments: [
      {
        filename: "succession.pdf",
        content: pdfBuffer
      }
    ]
  })
}

module.exports = {
  sendEmail
}