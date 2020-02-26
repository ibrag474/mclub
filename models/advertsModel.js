const {db} = require('../utils/db/db')

exports.postAdvert = (user, details, callback) => {
    db.query('SELECT advertid FROM adverts WHERE title = $1 AND description = $2 AND category= $3', 
    [details.title, details.description, details.category], (err, res) => {
        if (!err) {
            if (res.rowCount == 0) {
                const query = {
                    text: "INSERT INTO adverts (title, description, category, priceincents, userid) VALUES ($1, $2, $3, $4, $5)",
                    values: [details.title, details.description, details.category, details.priceincents, user.userid]
                }
                db.query(query, (err, success) => {
                    if (!err) {
                        callback(err, "Advertisement successfully created.")
                    } else {
                        console.log(err)
                        callback("Failed to save.", null)
                    }
                })
            } else {
                callback("Dublicate found.", null)
            }
        } else {
            console.log(err)
            callback("Try again later.", null)
        }
    })
}