const express = require('express')
const router = express.Router()

const userController = require('../controllers/userController')

//GET
router.get("/profile/me", userController.getMyProfile)

//PUT
router.put("/profile?:id", userController.editProfile)

//DELETE
router.delete("profile?:id", userController.deleteProfile)

module.exports = router