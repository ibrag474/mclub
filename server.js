require('dotenv/config')
const express = require('express')
const cors = require('cors')
const bp = require('body-parser')
const app = express()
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
    clientID: process.env.facebook_client_id,
    clientSecret: process.env.facebook_client_secret,
  }, function(accessToken, refreshToken, profile, done) {
    return done('', profile._json, '')
  }
))

app.use('/api/adverts', advertsRouter)
app.use('/api/auth', authRouter)
app.use('/api//user', userRouter)

app.listen(process.env.port, process.env.host, () => {
    console.log(`Mclub running on port ${process.env.port}`)
})

module.exports = app
