const express = require('express')
const cors = require('cors')
const bp = require('body-parser')
const app = express()
const {db} = require('./utils/db/db')
const {config} = require('./config')
const accessMgr = require('./utils/accessManager/accessManager')

const advertsRouter = require('./routes/adverts')
const authRouter = require('./routes/auth')
const userRouter = require('./routes/user')

app.use(bp.json({limit: '50mb'}))
//app.use(bp.urlencoded({extended: false}))

db.connect()

app.use(cors())

//decode jwt
app.use(accessMgr.checkToken)

app.use('/api/adverts', advertsRouter)
app.use('/api/auth', authRouter)
app.use('/api/user', userRouter)

app.listen(config.port, config.domain, () => {
    console.log(`Mclub running on port ${config.port}`)
})

module.exports = app
