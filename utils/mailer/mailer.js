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
        text: email.text
    }, (err, info) => {
        if (err) {
            console.log(err)
        }
    })
}

exports.sendEmailConfirmationLink = (email, code) => {
    const confirmationEmailHTML = `<h3>Sveikiname, Jus sėkmingai užsiregistravote Mclub</h3>
    <p>Beliko tik patvirtinti, kad savo el. paštą nurodydėte teisingai</p>
    <p>Kad užbaigtumėte registracijos procesą, paspauskite nuorodą esančią žemiau.</p>
    <a href="${config.domain}/auth/confirm?code=${code}">Patvirtinti el. pašto adresą</a>
    <p>Jeigu niekur nesiregistravote, nekrepkite dėmėsio į šį laišką.</p>
    <p>Pagarbiai,</p>
    <p>Mclub komanda</p>`
    const confirmationEmailPlain = `Sveikiname, Jus sėkmingai užsiregistravote Mclub\n
    Beliko tik patvirtinti, kad savo el. paštą nurodydėte teisingai\n
<<<<<<< HEAD
    Kad užbaigtumėte registracijos procesą, paspauskite nuorodą esančią žemiau.\n
    ${config.domain}/auth/confirm?code=${code}\n
=======
    Kad užbaigtumėte registracijos procesą, įstatykite nuorodą esančią žemiau į jūsų naršyklės langą.\n
    ${config.domain}/lt/patvirtinti_elpasta?code=${code}\n
>>>>>>> ceada77a24d537d426e789b41144226e0ba60302
    Jeigu niekur nesiregistravote, nekrepkite dėmėsio į šį laišką.\n
    Pagarbiai,\nMclub komanda`
    sendEmail({receiver: email, subject: "El. pašto patvirtinimas", text: confirmationEmailPlain})
}

exports.sendPswdResetLink = (email, code) => {
    const confirmationEmailHTML = `<h3>Jus pradėjote slaptažodžio keitimo procesą</h3>
    <p>Kad užbaigtumėte slaptažodžio keitimo procesą, paspauskite nuorodą esančią žemiau.</p>
<<<<<<< HEAD
    <a href="${config.domain}/auth/reset-pswd?code=${code}">Nustatyti naują slaptažodį</a>
    <p>Pagarbiai,</p>
    <p>Mclub komanda</p>`
    const confirmationEmailPlain = `Jus pradėjote slaptažodžio keitimo procesą\n
    Kad užbaigtumėte slaptažodžio keitimo procesą, paspauskite nuorodą esančią žemiau.\n
    ${config.domain}/auth/reset-pswd?code=${code}\n
    Pagarbiai,\n
    Mclub komanda`
    sendEmail({receiver: email, subject: "Slaptažodžio keitimas", text: confirmationEmailPlain, html: confirmationEmailHTML})
=======
    <a href="${config.domain}/api/auth/reset_pswd?code=${code}">Nustatyti naują slaptažodį</a>
    <p>Pagarbiai,</p>
    <p>Mclub komanda</p>`
    const confirmationEmailPlain = `Jus pradėjote slaptažodžio keitimo procesą\n
    Kad užbaigtumėte slaptažodžio keitimo procesą, įstatykite nuorodą esančią žemiau į jūsų naršyklės langą.\n
    ${config.domain}/auth/reset_pswd?code=${code}\n
    Pagarbiai,\n
    Mclub komanda`
    sendEmail({receiver: email, subject: "Slaptažodžio keitimas", text: confirmationEmailPlain})
>>>>>>> ceada77a24d537d426e789b41144226e0ba60302
}
