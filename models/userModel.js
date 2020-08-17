const db = require('../utils/db/db')
const { errCodes } = require('../errCodes')
const pswdHash = require('../utils/hashPswd')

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

exports.bookmarkAdvert = (userid, advertid, callback) => {
    db.runQueryWithValues("SELECT advertid FROM adverts WHERE advertid = $1", [advertid], (err, res) => {
        if (!err) {
            if (res.rowCount == 1) {
                db.runQueryWithValues("SELECT advertid FROM advert_bookmarks WHERE userid = $1 AND advertid = $2", [userid, advertid], (err, res) => {
                    if (!err) {
                        if (res.rowCount == 0) {
                            const query = {
                                text: "INSERT INTO advert_bookmarks (advertid, userid) VALUES($1, $2)",
                                values: [advertid, userid]
                            }
                            db.runQuery(query, (err, result) => {
                                if (!err) {
                                    callback(null, "Bookmarked successfully.")
                                } else {
                                    console.log(err)
                                    callback("Failed to bookmark", null)
                                }
                            })
                        } else {
                            callback("Failed to bookmark", "Already bookmarked.")
                        }
                    } else {
                        console.log(err)
                        callback("Failed to bookmark", null)
                    }
                })
            } else {
                callback("Failed to bookmark", "Advert does not exist.")
            }
        } else {
            console.log(err)
            callback("Failed to bookmark", null)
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

exports.deleteProfile = (userid, pswd, token, callback) => {
    db.runQueryWithValuesAsync("SELECT password FROM auth WHERE userid = $1",
        [userid])
        .then(res => {
            pswdHash.compare(pswd, res.rows[0].password, (err, match) => {
                if (match) {
                    const queries = [
                        {text: "INSERT INTO jwt_blacklist(jwt, creation_date) VALUES($1, NOW())", values: [token]},
                        {text: "DELETE FROM users WHERE userid = $1", values: [userid]},
                        {text: "DELETE FROM user_role WHERE userid = $1", values: [userid]},
                        {text: "DELETE FROM auth WHERE userid = $1", values: [userid]},
                        {text: "DELETE FROM adverts WHERE userid = $1", values: [userid]},
                        {text: "DELETE FROM advert_bookmarks WHERE userid = $1", values: [userid]}
                    ]
                
                    db.runTransactions(queries, (err, res) => {
                        if (!err) {
                            callback(null, true)
                          } else {
                            console.log(err)
                            callback("Failed to delete account.", null)
                          }
                    })
                } else {
                    callback('Incorrect password. Try again.', null)
                }
            })
        })
        .catch(err => {
            callback('Failed to check password. Try again later.', null)
        })
}

exports.removeAdvertBookmark = (userid, advertid, callback) => {
    const query = {
        text: "DELETE FROM advert_bookmarks WHERE userid = $1 AND advertid = $2",
        values: [userid, advertid]
    }
    db.runQuery(query, (err, result) => {
        if (!err) {
            callback(null, "Bookmark deleted successfully.")
        } else {
            console.log(err)
            callback("Failed to delete bookmark", null)
        }
    })
}