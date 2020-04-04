const { Pool } = require('pg')

const pool = new Pool({
  user: 'mclub',
  host: 'localhost',
  database: 'mclub',
  password: 'qwerty123456',
  port: 5432,
})

exports.runQuery = (query, callback) => {
  pool.connect((err, client, done) => {
    if (!err) {
      client.query(query, (err, results) => {
        done()
        callback(err, results)
      })
    } else {
      done()
      callback(err, null)
    }
  })
}

exports.runQueryWithValues = (query, values, callback) => {
  pool.connect((err, client, done) => {
    if (!err) {
      client.query(query, values, (err, results) => {
        done()
        callback(err, results)
      })
    } else {
      done()
      callback(err, null)
    }
  })
}