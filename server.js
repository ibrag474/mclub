const express = require('express')
const cors = require('cors')
const bp = require('body-parser')
const app = express()
const {config} = require('./config')
const accessMgr = require('./utils/accessManager/accessManager')
const passport = require('passport')
const FacebookTokenStrategy = require('passport-facebook-token')

const advertsRouter = require('./routes/adverts')
const authRouter = require('./routes/auth')
const userRouter = require('./routes/user')

app.use(bp.json({limit: '50mb'}))
app.use(bp.urlencoded({extended: false}))

app.use(cors())

//decode jwt
app.use(accessMgr.checkToken)

passport.use(new FacebookTokenStrategy({
    clientID: "882640422248032",
    clientSecret: "4d12ab9bc1c2ecdad776a7b47de5bc92",
  }, function(accessToken, refreshToken, profile, done) {
    return done('', profile._json, '')
  }
))

app.use('/adverts', advertsRouter)
app.use('/auth', authRouter)
app.use('/user', userRouter)

app.listen(config.port, "localhost", () => {
    console.log(`Mclub running on port ${config.port}`)
})

module.exports = app
