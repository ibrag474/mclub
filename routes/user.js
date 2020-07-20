const express = require('express')
const router = express.Router()

const userController = require('../controllers/userController')

//GET
router.get("/profile/me", userController.getMyProfile)

//POST
router.post('/ad_bookmark', userController.bookmarkAdvert)

//PUT
router.put("/profile", userController.editProfile)

//DELETE
router.delete("/profile", userController.deleteProfile)
router.delete("/ad_bookmark", userController.removeAdvertBookmark)

module.exports = router