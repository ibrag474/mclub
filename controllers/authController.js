const authModel = require('../models/authModel')

exports.login = (req, res) => {
    const json = req.body
    authModel.login(json.email, json.password, (err, token) => {
        if (!err) {
            res.json({
                "success": {
                    'message': 'Logged in successfully.',
                    'token': token
                }
            })
        } else {
            res.status(401).json({
                "error": {
                    "message": err
                }
            })
        }
    })
}

exports.register = (req, res) => {
    const json = req.body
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
}

exports.activation = (req, res) => {

}