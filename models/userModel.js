const db = require('../utils/db/db')
const { errCodes } = require('../errCodes')

exports.getMyProfile = (userid, callback) => {
    const query = {
        text: "SELECT userid, name, surname, email, phone FROM users WHERE userid = $1",
        values: [userid]
    }
    db.runQuery(query, (err, profile) => {
        if (!err) {
            callback(null, profile.rows[0])
        } else {
            console.log(err)
            callback("Failed to query profile", null)
        }
    })
}

exports.editProfile = (details, callback) => {
    let noEmptyValues = true
    for (const key in details) {
        if (details[key] == null || details[key] == "") {
            noEmptyValues = false
        }
    }
    if (noEmptyValues) {
        const query = {
            text: "UPDATE users SET name = $2, surname = $3, phone = $4 WHERE userid = $1",
            values: [details.userid, details.name, details.surname, details.phone]
        }
        db.runQuery(query, (err, success) => {
            if (!err) {
                callback(null, "Profile updated successfully.")
            } else {
                console.log(err)
                callback("Failed to update profile", null)
            }
        })
    } else {
        callback("Failed to update profile", {code: errCodes[3]})
    }
}

exports.deleteProfile = (userid, token, callback) => {
    const query = {
        text: "INSERT INTO jwt_blacklist(jwt, creation_date) VALUES($1, NOW())",
        values: [token]
    }
    db.runQuery(query, (err, success) => {
        if (!err) {
            db.runQuery("DELETE FROM users WHERE userid =" + userid, (err, success) => {
                if (!err) {
                    db.runQuery("DELETE FROM user_role WHERE userid =" + userid, (err, res) => { })
                    db.runQuery("DELETE FROM auth WHERE userid =" + userid, (err, res) => { })
                    db.runQuery("DELETE FROM adverts WHERE userid =" + userid, (err, res) => { })
                    callback(null, "Profile deleted successfully.")
                } else {
                    console.log(err)
                    callback("Failed to delete profile", null)
                }
            })
        } else {
            console.log(err)
            callback("Failed to log out user.", null)
        }
    })
}