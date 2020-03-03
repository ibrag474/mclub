const express = require('express')
const router = express.Router()

const advertsController = require('../controllers/advertsController')

//GET
router.get('/', advertsController.getAdvertsByCategory)
router.get('/advert', advertsController.getAdvert)
router.get('/search', advertsController.searchAdverts)
router.get('/my', advertsController.getMyAdverts)

//POST
router.post('/advert', advertsController.postAdvert)

//PUT
router.put('/advert?:id', advertsController.editAdvert)

//DELETE
router.delete('/advert?:id', advertsController.deleteAdvert)

module.exports = router