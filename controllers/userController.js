const userModel = require('../models/userModel')
const { checkProperties } = require('../utils/checkProperties')

exports.getMyProfile = (req, res) => {
    userModel.getMyProfile(req.user.userid, (err, profile) => {
        if (!err) {
            res.json({ profile: profile })
        } else {
            res.status(404).json({
                "error": {
                    "message": err
                }
            })
        }
    })
}

exports.editProfile = (req, res) => {
    const details = req.body.profile
    const props = ["name", "surname", "phone"]
    if (checkProperties(props, details)) {
        details.userid = req.user.userid
        userModel.editProfile(details, (err, message) => {
            if (!err) {
                res.json({ success: { message: message } })
            } else {
                res.status(403).json({
                    error: {
                        message: err,
                        details: message
                    }
                })
            }
        })
    } else {
        res.status(400).json({ error: { message: "Missing properties." } })
    }
}

exports.bookmarkAdvert = (req, res) => {
    const details = req.body
    userModel.bookmarkAdvert(req.user.userid, details.advertid, (err, result) => {
        if (!err) {
            res.json({
                success: {
                    message: result
                }
            })
        } else {
            res.status(403).json({
                error: {
                    message: err,
                    exception: result
                }
            })
        }
    })
}

exports.deleteProfile = (req, res) => {
    userModel.deleteProfile(req.user.userid, req.body.password, req.get('token'), (err, success) => {
        if (!err) {
            res.json({
                success: {
                    message: "Profile removed successfully."
                }
            })
        } else {
            res.status(404).json({
                error: {
                    message: err
                }
            })
        }
    })
}

exports.removeAdvertBookmark = (req, res) => {
    userModel.removeAdvertBookmark(req.user.userid, req.body.advertid, (err, result) => {
        if (!err) {
            res.json({
                success: {
                    message: "Bookmark removed successfully."
                }
            })
        } else {
            res.status(403).json({
                error: {
                    message: err
                }
            })
        }
    })
}