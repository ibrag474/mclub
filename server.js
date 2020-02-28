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

app.use(bp.json())
app.use(bp.urlencoded({extended: false}))

db.connect()

const corsOptions = {
  origin: 'http://localhost:3000',
  optionsSuccessStatus: 200 // some legacy browsers (IE11, various SmartTVs) choke on 204
}
app.use(cors(corsOptions))

//decode jwt
app.use(accessMgr.checkToken)

app.use('/adverts', advertsRouter)
app.use('/auth', authRouter)
app.use('/user', userRouter)

app.listen(config.port, config.domain, () => {
    console.log(`Mclub running on port ${config.port}`)
})

module.exports = app