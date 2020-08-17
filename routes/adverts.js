const express = require('express')
const router = express.Router()

const advertsController = require('../controllers/advertsController')

//GET
router.get('/bookmarked', advertsController.getBookmarkedAdverts)
router.get('/advert', advertsController.getAdvert)
router.get('/categories', advertsController.getCategories)
router.get('/search', advertsController.searchAdverts)
router.get('/latest', advertsController.getLatestAdverts)
router.get('/my', advertsController.getMyAdverts)

//POST
router.post('/advert', advertsController.postAdvert)
router.post('/advert/pictures', advertsController.addPictures)

//PUT
router.put('/advert?:id', advertsController.editAdvert)
router.put('/advert/pictures', advertsController.reorderImages)

//DELETE
router.delete('/advert?:id', advertsController.grantAccess('DELETE', 'advert'), advertsController.deleteAdvert)
router.delete('/advert/pictures', advertsController.deletePicture)

module.exports = router