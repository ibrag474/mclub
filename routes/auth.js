const express = require('express')
const router = express.Router()

const authController = require('../controllers/authController')

//GET

//POST
router.post('/login', authController.login)
router.post('/register', authController.register)
router.post('/confirm_email', authController.confirmEmail)
router.post('/resend_email_confirmation', authController.resendEmailConfirmation)

module.exports = router