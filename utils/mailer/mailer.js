const nodemailer = require('nodemailer')
const {config} = require('../../config')

exports.sendEmail = (email) => {
    transport = nodemailer.createTransport({
         host: 'localhost', 
         port: 25, 
         secure: false, 
         tls: { rejectUnauthorized: false } 
    })

    transport.sendMail({
        from: `No reply <noreply@${config.domain}>`,
        to: email.receiver,
        subject: email.subject,
        text: email.text
    }, (err, info) => {
        if (err) {
            console.log(err)
        }
    })
}
//to call
//sendEmail({receiver: "ibragimsabanovic91@gmail.com", subject: "Testavimas", text: "El. laiško tekstas."})
