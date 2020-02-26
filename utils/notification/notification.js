const {notificationTypes} = require('../notification/notificationTypes')
const {db} = require('../db/db')
const {config} = require('../../config')

exports.types = notificationTypes

exports.create = (type, sid, rid, itemId) => {
    const query = {
        text: "",
        values: [type, sid, rid, itemId]
    }
    db.query(query, (err, success) => {
        if (err) {
            console.log(err)
        }
    })
}

exports.load = (rid, callback) => {
    const query = {
        text: "",
        values: [rid]
    }
    db.query(query, (err, notifs) => {
        if (!err) {
            const constructedNotifs = notifs.rows.map((notif) => {
                //use PostgreSQL conditional expressions to determine notification type
                let text = notif.description
                /*itch(notif.type) {
                    case TYPE
                    break;
                }*/
                return notif
            })
            callback(null, constructedNotifs)
        } else {
            callback(err, null)
        }
    })
}