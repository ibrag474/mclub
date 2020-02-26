const express = require('express')
const bp = require('body-parser')
const jwt = require('./utils/jwt/jwt')
const app = express()
const {db} = require('./utils/db/db')
const {config} = require('./config')

const advertsRouter = require('./routes/adverts')
const authRouter = require('./routes/auth')
const userRouter = require('./routes/user')

app.use(bp.json())
app.use(bp.urlencoded({extended: false}))

db.connect()

//decode jwt
app.use((req, res, next) => {
    const token = req.get('token')
    const path = req.path
    if (token != null) {
        jwt.decodeToken(token, (err, decoded) => {
            if (!err) {
                req.user = decoded
                next()
            } else {
                res.status(401).json({
                    error: {
                        expired: true,
                        message: 'Token expired'
                    }
                })
            }
        })
    } else {
        if (req.path.split('/')[1] == 'auth') next()
        else res.status(401).json({
            error: {
                message: 'Not authorized'
            }
        })
    }
})

app.use('/adverts', advertsRouter)
app.use('/auth', authRouter)
app.use('/user', userRouter)

app.listen(config.port, config.domain, () => {
    console.log(`Mclub running on port ${config.port}`)
})

module.exports = app