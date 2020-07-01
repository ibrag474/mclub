const advertsModel = require('../models/advertsModel')
const { checkProperties } = require('../utils/checkProperties')
const { roles } = require('../utils/accessManager/roles')
const e = require('express')

exports.grantAccess = (action, resource) => {
    return async (req, res, next) => {
        let details
        if (req.method !== "GET" && req.method !== "DELETE") details = req.body.advert
        else details = req.query
        if (checkProperties(["advertid"], details)) {
            advertsModel.getOwner(req.user.userid, details.advertid, owner => {
                if (owner) {
                    if (roles[req.user.role][action]['own'].includes(resource)) {
                        next()
                    } else {
                        res.status(401).json({ error: { message: "You don't have permission to affect that resource." } })
                    }
                } else {
                    if (roles[req.user.role][action]['any'].includes(resource)) {
                        next()
                    } else {
                        res.status(401).json({ error: { message: "You don't have permission to affect that resource." } })
                    }
                }
            })
        } else {
            res.status(401).json({ error: { message: "Invalid request, unable to grant access." } })
        }
    }
}

exports.getLatestAdverts = (req, res) => {
    advertsModel.getLatestAdverts((err, adverts) => {
        if (!err) {
            res.json({adverts: adverts})
        } else {
            res.status(404).json({ error: { message: "Failed to load adverts.", exception: err } })
        }
    })
}

exports.getMyAdverts = (req, res) => {
    advertsModel.getMyAdverts(req.user.userid, (err, myAdverts) => {
        if (!err) {
            res.json({ adverts: myAdverts })
        } else {
            res.status(404).json({ error: { message: "Failed to load adverts.", exception: err } });
        }
    })
}       

exports.searchAdverts = (req, res) => {
    const details = req.query
    if (details.hasOwnProperty("query")) {
        if (details.query.length > 0) {
            details.query.split(" ").forEach((word, index) => {
                if (index == 0) details.query = word
                else details.query += " & " + word
            });
        } else {
            delete details.query
        }
    }
    if (details.hasOwnProperty("query") || details.hasOwnProperty("category") || details.hasOwnProperty("minPrice") 
    || details.hasOwnProperty("maxPrice") || details.hasOwnProperty("city")) {
        advertsModel.searchAdverts(details, (err, adverts) => {
            if (!err) {
                res.json({ adverts: adverts })
            } else {
                res.status(404).json({ error: { message: "Failed to load adverts.", exception: err } });
            }
        })
    } else {
        res.status(403).json({ error: { message: "No search parameters." } })
    }
}

exports.getAdvertsByCategory = (req, res) => {
    const details = req.query
    if (checkProperties(["category"], details)) {
        advertsModel.getAdvertsByCategory(details, (err, adverts) => {
            if (!err) {
                res.json({ adverts: adverts })
            } else {
                res.status(404).json({ error: { message: "Failed to load adverts.", exception: err } });
            }
        })
    }
}

exports.getCategories = (req, res) => {
    advertsModel.loadCategories((err, categories) => {
        if (!err) {
            res.json({ categories: categories })
        } else {
            res.status(404).json({ error: { message: "Failed to load adverts.", exception: err } });
        }
    })
}

exports.getAdvert = (req, res) => {
    const details = req.query
    if (checkProperties(["advertid"], details)) {
        advertsModel.getAdvert(details, (err, advert) => {
            if (!err) {
                res.json({ advert: advert })
            } else {
                res.status(404).json({ error: { message: "Failed to load advert.", exception: err } });
            }
        })
    }
}

exports.postAdvert = (req, res) => {
    const details = req.body.advert
    const props = ["title", "description", "category", "priceincents", "city"]
    if (checkProperties(props, details)) {
        advertsModel.postAdvert(req.user, details, (err, message) => {
            if (!err) {
                res.json({ success: { message: message } })
            } else {
                res.status(403).json({ error: { message: "Failed to create advert.", exception: err, details: message } });
            }
        })
    } else {
        res.status(400).json({ error: { message: "Missing properties." } })
    }
}

exports.editAdvert = (req, res) => {
    const details = req.body.advert
    const props = ["advertid", "title", "description", "priceincents", "city"]
    if (checkProperties(props, details)) {
        advertsModel.editAdvert(req.user, details, (err, message) => {
            if (!err) {
                res.json({ success: { message: message } })
            } else {
                console.log(err)
                res.status(403).json({ error: { message: "Failed to edit advert." } });
            }
        })
    }
}

exports.reorderImages = (req, res) => {
    let details = req.body.advert
    const props = ["advertid", "imgOrder"]
    if (checkProperties(props, details)) {
        details.userid = req.user.userid
        advertsModel.reorderAdvertImages(details, (err) => {
            if (!err) {
                res.json({ success: { message: "Successfully changed image order." } })
            } else {
                res.status(403).json({ error: { message: err } })
            }
        })
    } else {
        res.status(400).json({ error: { message: "Missing properties." } })
    }
}

exports.addPictures = (req, res) => {
    let details = req.body.advert
    const props = ["advertid", "images"]
    if (checkProperties(props, details)) {
        details.userid = req.user.userid
        advertsModel.addAdvertImages(details, (err) => {
            if (!err) {
                res.json({ success: { message: "Successfully added images." } })
            } else {
                res.status(403).json({ error: { message: err } })
            }
        })
    } else {
        res.status(400).json({ error: { message: "Missing properties." } })
    }
}

exports.deletePicture = (req, res) => {
    let details = req.body.advert
    const props = ["advertid", "imgid"]
    if (checkProperties(props, details)) {
        details.userid = req.user.userid
        advertsModel.deleteAdvertImage(details, (err) => {
            if (!err) {
                res.json({ success: { message: "Successfully deleted image." } })
            } else {
                res.status(403).json({ error: { message: err } })
            }
        })
    } else {
        res.status(400).json({ error: { message: "Missing properties." } })
    }
}

exports.deleteAdvert = (req, res) => {
    const details = req.query.advertid
    if (details != null) {
        advertsModel.deleteAdvert(details, (err, message) => {
            if (!err) {
                res.json({ success: { message: message } })
            } else {
                res.status(403).json({ error: { message: "Failed to delete advert.", exception: err } });
            }
        })
    }
}