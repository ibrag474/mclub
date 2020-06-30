const express = require('express')
const router = express.Router()
const passport = require('passport')
const authController = require('../controllers/authController')

//GET

//POST
router.post('/facebook', passport.authenticate('facebook-token', {session: false}), function(req, res, next) {
    if (!req.user) {
      return res.send(401, 'User Not Authenticated')
    }
    next()
}, authController.facebook)
router.post('/login', authController.login)
router.post('/register', authController.register)
router.post('/confirm_email', authController.confirmEmail)
router.post('/resend_email_confirmation', authController.resendEmailConfirmation)
router.post('/forgot_password', authController.forgotPassword)
router.post('/reset_password', authController.resetPassword)

module.exports = router