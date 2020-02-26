const { Pool } = require('pg')

const client = new Pool({
    user: 'mclub',
    host: 'localhost',
    database: 'mclub',
    password: 'qwerty123456',
    port: 5432,
  })

exports.db = client