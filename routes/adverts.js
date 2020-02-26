const express = require('express')
const router = express.Router()

const advertsController = require('../controllers/advertsController')

//GET

//POST
router.post('/advert', advertsController.postAdvert)

module.exports = router