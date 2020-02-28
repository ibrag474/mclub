const { Pool } = require('pg')

const client = new Pool({
    user: 'userapi',
    host: 'localhost',
    database: 'mclub',
    password: 'mclubApipswd2020',
    port: 5432,
  })

exports.db = client
