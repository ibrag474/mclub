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