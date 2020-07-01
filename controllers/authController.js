const authModel = require('../models/authModel')
const { checkProperties } = require('../utils/checkProperties')

exports.facebook = (req, res) => {
    authModel.loginWithFacebook(req.user, (err, result) => {
        if (!err) {
            res.json({
                success: {
                    message: 'Logged in successfully.',
                    token: result
                }
            })
        } else {
            res.status(401).json({
                "error": {
                    "message": err,
                    "details": response
                }
            })
        }
    })
}

exports.login = (req, res) => {
    const json = req.body
    const props = ["email", "password"]
    if (checkProperties(props, json)) {
        authModel.login(json.email, json.password, (err, response) => {
            if (!err) {
                res.json({
                    "success": {
                        'message': 'Logged in successfully.',
                        'token': response
                    }
                })
            } else {
                res.status(401).json({
                    "error": {
                        "message": err,
                        "details": response
                    }
                })
            }
        })
    } else {
        res.status(400).json({ error: { message: "Missing properties." } })
    }
}

exports.register = (req, res) => {
    const json = req.body
    const props = ["email", "password", "name", "surname", "phone"]
    if (checkProperties(props, json)) {
        authModel.register(json, (err, status) => {
            if (status) {
                res.json({
                    "success" : {
                        "message": "Registered successfully."
                    }
                })
            } else {
                res.status(403).json({
                    "error": {
                        "message": "Failed to register new user.",
                        "exception": err
                    }
                })
            }
        })
    } else {
        res.status(400).json({ error: { message: "Missing properties." } })
    }
}

exports.confirmEmail = (req, res) => {
    const json = req.body
    const props = ["code"]
    if (checkProperties(props, json)) {
        authModel.confirmEmail(json.code, (err, status) => {
            if (status) {
                res.json({
                    "success" : {
                        "message": "Email confirmed successfully."
                    }
                })
            } else {
                res.status(403).json({
                    "error": {
                        "message": "Failed to confirm your email.",
                        "exception": err
                    }
                })
            }
        })
    } else {
        res.status(400).json({ error: { message: "Missing properties." } })
    }
}

exports.resendEmailConfirmation = (req, res) => {
    const json = req.body
    const props = ["email"]
    if (checkProperties(props, json)) {
        authModel.resendConfirmationEmail(json.email, (err, message) => {
            if (message) {
                res.json({
                    "success" : {
                        "message": message
                    }
                })
            } else {
                res.status(403).json({
                    "error": {
                        "message": "Failed to resend your email confirmation code.",
                        "exception": err
                    }
                })
            }
        })
    } else {
        res.status(400).json({ error: { message: "Missing properties." } })
    }
}

exports.forgotPassword = (req, res) => {
    const json = req.body
    const props = ["email"]
    if (checkProperties(props, json)) {
        authModel.forgotPassword(json.email, (err, message) => {
            if (message) {
                res.json({
                    "success" : {
                        "message": message
                    }
                })
            } else {
                res.status(403).json({
                    "error": {
                        "message": "Failed to send new password.",
                        "exception": err
                    }
                })
            }
        })
    } else {
        res.status(400).json({ error: { message: "Missing properties." } })
    }
}

exports.resetPassword = (req, res) => {
    const json = req.body
    const props = ["code", "password"]
    if (checkProperties(props, json)) {
        authModel.resetPassword(json.code, json.password, (err, message) => {
            if (message) {
                res.json({
                    "success" : {
                        "message": message
                    }
                })
            } else {
                res.status(403).json({
                    "error": {
                        "message": "Failed to set new password.",
                        "exception": err
                    }
                })
            }
        })
    } else {
        res.status(400).json({ error: { message: "Missing properties." } })
    }
}