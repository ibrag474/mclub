const nodemailer = require('nodemailer')
const {config} = require('../../config')

function sendEmail(email) {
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
        text: email.text,
        html: email.html
    }, (err, info) => {
        if (err) {
            console.log(err)
        }
    })
}
//to call
//sendEmail({receiver: "ibragimsabanovic91@gmail.com", subject: "Testavimas", text: "El. laiško tekstas."})

exports.sendEmailConfirmationLink = (email, code) => {
    const confirmationEmail = `<h3>Sveikiname, Jus sėkmingai užsiregistravote Mclub</h3>
    <p>Beliko tik patvirtinti, kad savo el. paštą nurodydėte teisingai</p>
    <p>Kad užbaigtumėte registracijos procesą, paspauskite nuorodą esančią žemiau.</p>
    <a href="${config.domain}/auth/confirm_email?code=${code}">Patvirtinti el. pašto adresą</a>
    <p>Jeigu niekur nesiregistravote, nekrepkite dėmėsio į šį laišką.</p>
    <p>Pagarbiai,</p>
    <p>Mclub komanda</p>`
    sendEmail({receiver: email, subject: "El. pašto patvirtinimas", text: "", html: confirmationEmail})
}