const express = require('express')
const userController = require('../controllers/userController')

const router = new express.Router()

// user login
router.post('/login',userController.loginController)

module.exports = router
