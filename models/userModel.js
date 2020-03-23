const { db } = require('../utils/db/db')

exports.getMyProfile = (userid, callback) => {
    const query = {
        text: "SELECT userid, name, surname, email, phone FROM users WHERE userid = $1",
        values: [userid]
    }
    db.query(query, (err, profile) => {
        if (!err) {
            callback(null, profile.rows[0])
        } else {
            console.log(err)
            callback("Failed to query profile", null)
        }
    })
}

exports.editProfile = (details, callback) => {
    const query = {
        text: "UPDATE users SET name = $2, surname = $3, phone = $4 WHERE userid = $1",
        values: [details.userid, details.name, details.surname, details.phone]
    }
    db.query(query, (err, success) => {
        if (!err) {
            callback(null, "Profile updated successfully.")
        } else {
            console.log(err)
            callback("Failed to update profile", null)
        }
    })
}

exports.deleteProfile = (userid, token, callback) => {
    const query = {
        text: "INSERT INTO jwt_blacklist(jwt, creation_date) VALUES($1, NOW())",
        values: [token]
    }
    db.query(query, (err, success) => {
        if (!err) {
            db.query("DELETE FROM users WHERE userid =" + userid, (err, success) => {
                if (!err) {
                    db.query("DELETE FROM user_role WHERE userid =" + userid, null)
                    db.query("DELETE FROM auth WHERE userid =" + userid, null)
                    db.query("DELETE FROM adverts WHERE userid =" + userid, null)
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