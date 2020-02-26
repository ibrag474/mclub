const advertsModel = require('../models/advertsModel')

exports.postAdvert = (req, res) => {
    const details = req.body.advert
    const props = ["title", "description", "category", "priceincents"]
    if (checkProperties(props, details)) {
        advertsModel.postAdvert(req.user, details, (err, message) => {
            if (!err) {
                res.json({success: {message: message}})
            } else {
                res.status(403).json({error: {message: "Failed to create advert.", exception: err}});
            }
        })
    } else {
        res.status(400).json({error: {message: "Missing properties."}})
    }
}

function checkProperties(props, toCheck) {
    let good = true
    props.forEach(prop => {
        if (!toCheck.hasOwnProperty(prop)) {
            good = false
        }
    });
    return good
}