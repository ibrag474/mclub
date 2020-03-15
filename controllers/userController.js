const userModel = require('../models/userModel')

exports.getMyProfile = (req, res) => {
    userModel.getMyProfile(req.user.userid, (err, profile) => {
        if (!err) {
            res.json({profile: profile})
        } else {
            res.status(404).json({
                "error": {
                    "message": err
                }
            })
        }
    })
}

exports.editProfile = () => {

}

exports.deleteProfile = () => {

}