const db = require('../utils/db/db')
const { ImageManager } = require('../utils/fileUpload/imageManager')
const { errCodes } = require('../errCodes')

exports.getOwner = (userid, advertid, callback) => {
    const query = {
        text: "SELECT advertid FROM adverts WHERE advertid = $1 AND userid = $2",
        values: [advertid, userid]
    }
    db.runQuery(query, (err, result) => {
        if (!err) {
            if (result.rowCount == 1) {
                callback(true)
            } else {
                callback(false)
            }
        } else {
            console.log(err)
            callback(false)
        }
    })
}

exports.getBookmarkedAdverts = (userid, callback) => {
    const query = {
        text: "SELECT advertid, title, category_id, priceincents, userid FROM adverts WHERE advertid IN (SELECT advertid FROM advert_bookmarks WHERE userid = $1)",
        values: [userid]
    }
    db.runQuery(query, (err, adverts) => {
        if (!err) {
            let imgManager = new ImageManager()
            imgManager.loadImage(adverts.rows, (imgs) => {
                imgs.forEach((img, index) => {
                    adverts.rows[index].image = img
                });
                callback(null, adverts.rows)
            })
        } else {
            console.log(err)
            callback("Failed to load bookmarks", null)
        }
    })
}

exports.getLatestAdverts = (callback) => {
    const query = {
        text: "SELECT adverts.advertid, adverts.title, adverts.priceincents, adverts.uploaddate FROM adverts ORDER BY adverts.uploaddate DESC LIMIT 10",
        values: []
    }
    db.runQuery(query, (err, adverts) => {
        if (!err) {
            let imgManager = new ImageManager()
            imgManager.loadImage(adverts.rows, (imgs) => {
                imgs.forEach((img, index) => {
                    adverts.rows[index].image = img
                });
                callback(null, adverts.rows)
            })
        } else {
            console.log(err)
            callback("Failed to load latest adverts.", null)
        }
    })
}

exports.loadCategories = (callback) => {
    const query = {
        text: "SELECT id, name, parent_id FROM advert_category",
        values: []
    }
    db.runQuery(query, (err, categories) => {
        if (!err) {
            callback(null, categories.rows)
        } else {
            console.log(err)
            callback("Failed to retrieve data.", null)
        }
    })
}

exports.getMyAdverts = (details, callback) => {
    const query = {
        text: "SELECT adverts.advertid, adverts.title, adverts.priceincents FROM adverts \
        WHERE userid = $1 ORDER BY uploaddate DESC LIMIT 16 OFFSET $2",
        values: [details.userid, details.cursor]
    }
    db.runQuery(query, (err, adverts) => {
        if (!err) {
            let imgManager = new ImageManager()
            imgManager.loadImage(adverts.rows, (imgs) => {
                imgs.forEach((img, index) => {
                    adverts.rows[index].image = img
                });
                callback(null, adverts.rows)
            })
        } else {
            console.log(err)
            callback("Failed to retrieve data.", null)
        }
    })
}


exports.searchAdverts = (details, callback) => {
    const query = {
        text: "SELECT adverts.advertid, adverts.title, adverts.priceincents FROM adverts \
        WHERE 1 = 1",
        values: []
    }
    if (details.hasOwnProperty("query")) {
        query.text += ` AND document_vectors @@ to_tsquery($${query.values.length + 1})`
        query.values.push(details.query)
    }
    if (details.hasOwnProperty("category")) {
        query.text += " AND category_id = $" + (query.values.length + 1)
        query.values.push(details.category)
    }
    if (details.hasOwnProperty("minPrice")) {
        query.text += " AND priceincents > $" + (query.values.length + 1)
        query.values.push(details.minPrice)
    }
    if (details.hasOwnProperty("maxPrice")) {
        query.text += " AND priceincents < $" + (query.values.length + 1)
        query.values.push(details.maxPrice)
    }
    if (details.hasOwnProperty("city")) {
        query.text += " AND city = $" + (query.values.length + 1)
        query.values.push(details.city)
    }
    query.text += " ORDER BY uploaddate DESC"
    query.text += ` LIMIT 16 OFFSET $${query.values.length + 1}`
    query.values.push(details.cursor)
    db.runQuery(query, (err, adverts) => {
        if (!err) {
            let imgManager = new ImageManager()
            imgManager.loadImage(adverts.rows, (imgs) => {
                imgs.forEach((img, index) => {
                    adverts.rows[index].image = img
                });
                callback(null, adverts.rows)
            })
        } else {
            console.log(err)
            callback("Failed to run search", null)
        }
    })
}

exports.getAdvert = (details, callback) => {
    const query = {
        text: "SELECT adverts.advertid, adverts.title, adverts.description, adverts.priceincents, adverts.uploadDate, adverts.category_id, \
        advert_category.name AS category_name, adverts.city, adverts.with_postbox_price, adverts.with_courier_price,\
        adverts.with_post_price, users.name, users.phone FROM adverts \
        INNER JOIN users ON adverts.userid = users.userid INNER JOIN advert_category ON adverts.category_id = advert_category.id \
        WHERE adverts.advertid = $1",
        values: [details.advertid]
    }
    db.runQuery(query, (err, advert) => {
        if (!err) {
            if (advert.rowCount > 0) {
                let imgManager = new ImageManager()
                imgManager.loadImages([advert.rows[0].advertid], (err, images) => {
                    if (!err) {
                        advert.rows[0].images = images
                        callback(null, advert.rows[0])
                    } else {
                        callback(err, null)
                    }
                })
            } else {
                callback("Advert not found.")
            }
        } else {
            console.log(err)
            callback("Failed to load advert.", null)
        }
    })
}

exports.postAdvert = (user, details, callback) => {
    db.runQueryWithValuesAsync('SELECT advertid FROM adverts WHERE title = $1 AND description = $2 AND category_id= $3',
        [details.title, details.description, details.category])
        .then((res) => {
            if (res.rowCount == 0) {
                db.runQueryWithValuesAsync('SELECT name FROM advert_category WHERE id = $1',
                    [details.category])
                    .then((res) => {
                        if (res.rowCount != 0) {
                            db.runQueryWithValuesAsync('SELECT phone FROM users WHERE userid = $1',
                                [user.userid])
                                .then((res) => {
                                    if (res.rows[0].phone != null) {
                                        const query = {
                                            text: "INSERT INTO adverts (title, description, category_id, priceincents, userid, document_vectors, city, uploaddate, with_postbox_price, \
                                                with_courier_price, with_post_price) \
                                                VALUES ((SELECT $1::VARCHAR), $2, $3, $4, $5, (to_tsvector($1) || to_tsvector($2)), $6, NOW(), $7, $8, $9) \
                                                RETURNING advertid",
                                            values: [details.title, details.description, details.category,
                                            Math.round(details.priceincents + Number.EPSILON), user.userid,
                                            details.city, details.with_postbox_price, details.with_courier_price, details.with_post_price]
                                        }
                                        db.runQueryAsync(query)
                                            .then((res) => {
                                                let images = new ImageManager()
                                                images.uploadImages(res.rows[0].advertid, details.images)
                                                callback(null, "Advertisement successfully created.")
                                            })
                                            .catch((err) => {
                                                console.log(err)
                                                callback("Failed to save.", null)
                                            })
                                    } else {
                                        callback('Account without assigned phone number.', { code: errCodes[2] })
                                    }
                                })
                                .catch((err) => {
                                    console.log(err)
                                    callback('Cannot check your phone number. Try again later...', null)
                                })
                        } else {
                            callback("Specified category does not exist!", null)
                        }
                    })
                    .catch((err) => {
                        console.log(err)
                        callback("Failed to validate category.", null)
                    })
            } else {
                callback("Dublicate found.", null)
            }
        })
        .catch((err) => {
            console.log(err)
            callback("Try again later.", null)
        })
    /*db.runQueryWithValues('SELECT advertid FROM adverts WHERE title = $1 AND description = $2 AND category_id= $3',
        [details.title, details.description, details.category], (err, res) => {
            if (!err) {
                if (res.rowCount == 0) {
                    db.runQueryWithValues('SELECT phone FROM users WHERE userid = $1',
                    [user.userid], (err, res) => {
                        if (!err) {
                            if (res.rows[0].phone != null) {
                                const query = {
                                    text: "INSERT INTO adverts (title, description, category_id, priceincents, userid, document_vectors, city, uploaddate, with_postbox_price, \
                                        with_courier_price, with_post_price) \
                                        VALUES ((SELECT $1::VARCHAR), $2, $3, $4, $5, (to_tsvector($1) || to_tsvector($2)), $6, NOW(), $7, $8, $9) \
                                        RETURNING advertid",
                                    values: [details.title, details.description, details.category,
                                        Math.round(details.priceincents + Number.EPSILON), user.userid,
                                        details.city, details.with_postbox_price, details.with_courier_price, details.with_post_price]
                                }
                                db.runQuery(query, (err, success) => {
                                    if (!err) {
                                        let images = new ImageManager()
                                        images.uploadImages(success.rows[0].advertid, details.images)
                                        callback(err, "Advertisement successfully created.")
                                    } else {
                                        console.log(err)
                                        callback("Failed to save.", null)
                                    }
                                })
                            } else {
                                callback('Account without assigned phone number.', {code: errCodes[2]})
                            }
                        }
                    })
                } else {
                    callback("Dublicate found.", null)
                }
            } else {
                console.log(err)
                callback("Try again later.", null)
            }
        })*/
}

exports.editAdvert = (user, details, callback) => {
    db.runQueryWithValues('SELECT advertid FROM adverts WHERE advertid = $1 AND userid = $2',
        [details.advertid, user.userid], (err, res) => {
            if (!err) {
                if (res.rowCount == 1) {
                    const query = {
                        text: "UPDATE adverts SET title = (SELECT $1::VARCHAR), description = $2, priceincents = $3,\
                    document_vectors = (to_tsvector($1) || to_tsvector($2)), city = $5, with_postbox_price = $6, \
                    with_courier_price = $7, with_post_price = $8 WHERE advertid = $4",
                        values: [details.title, details.description, Math.round(details.priceincents + Number.EPSILON),
                        res.rows[0].advertid, details.city, details.with_postbox_price, details.with_courier_price,
                        details.with_post_price]
                    }
                    db.runQuery(query, (err, success) => {
                        if (!err) {
                            callback(null, "Advert updated successfully.")
                        } else {
                            callback(err, null)
                        }
                    })
                } else callback("Incorrect advert id.", null)
            }
        })
}

exports.deleteAdvert = (advertid, callback) => {
    const query = {
        text: "DELETE FROM adverts WHERE advertid = $1",
        values: [advertid]
    }
    db.runQuery(query, (err, success) => {
        if (!err) {
            let images = new ImageManager()
            images.deleteImages(advertid)
            callback(null, "Advert deleted successfully.")
        } else {
            console.log(err)
            callback("Failed to delete advert.", null)
        }
    })
}

exports.addAdvertImages = (details, callback) => {
    const query = {
        text: "SELECT advertid, userid FROM adverts WHERE advertid = $1",
        values: [details.advertid]
    }
    db.runQuery(query, (err, advert) => {
        if (!err) {
            if (advert.rowCount > 0) {
                if (advert.rows[0].userid == details.userid) {
                    let images = new ImageManager()
                    images.uploadMoreImages(advert.rows[0].advertid, details.images, (err) => {
                        if (!err) {
                            callback(null, "ok")
                        } else {
                            console.log(err)
                            callback("Failed to add images", null)
                        }
                    })
                } else {
                    callback("You do not have rights to edit this advert.", null)
                }
            } else {
                callback("Invalid advert id.", null)
            }
        } else {
            console.log(err)
            callback("Failed to add advert images.", null)
        }
    })
}

exports.reorderAdvertImages = (details, callback) => {
    const query = {
        text: "SELECT advertid, userid FROM adverts WHERE advertid = $1",
        values: [details.advertid]
    }
    db.runQuery(query, (err, advert) => {
        if (!err) {
            if (advert.rowCount > 0) {
                if (advert.rows[0].userid == details.userid) {
                    let images = new ImageManager()
                    images.reorderAdvertImages(advert.rows[0].advertid, details.imgOrder, (err) => {
                        if (!err) {
                            callback(null, "ok")
                        } else {
                            console.log(err)
                            callback("Failed to reorder images", null)
                        }
                    })
                } else {
                    callback("You do not have rights to edit this advert.", null)
                }
            } else {
                callback("Invalid advert id.", null)
            }
        } else {
            console.log(err)
            callback("Failed to reorder advert images.", null)
        }
    })
}

exports.deleteAdvertImage = (details, callback) => {
    const query = {
        text: "SELECT advertid, userid FROM adverts WHERE advertid = $1",
        values: [details.advertid]
    }
    db.runQuery(query, (err, advert) => {
        if (!err) {
            if (advert.rowCount > 0) {
                if (advert.rows[0].userid == details.userid) {
                    let images = new ImageManager()
                    images.deleteImage(advert.rows[0].advertid, details.imgid, (err) => {
                        if (!err) {
                            callback(null, "ok")
                        } else {
                            console.log(err)
                            callback("Failed to reorder images", null)
                        }
                    })
                } else {
                    callback("You do not have rights to edit this advert.", null)
                }
            } else {
                callback("Invalid advert id.", null)
            }
        } else {
            console.log(err)
            callback("Failed to delete advert image.", null)
        }
    })
}
