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

exports.runTransactions = (queryArray, callback) => {
  pool.connect((err, client, done) => {
    const shouldAbort = err => {
      if (err) {
        console.error('Error in transaction', err.stack)
        client.query('ROLLBACK', err => {
          if (err) {
            callback(err.stack, null)
          }
          done()
        })
      }
      return !!err
    }
    client.query('BEGIN', err => {
      let prevError = err
      for (let i = 0; i < queryArray.length; i++) {
        if (shouldAbort(prevError) &&  i < queryArray.length) {
          return client.query(query[i], (err, res) => {
            if (err) {
              prevError = err
            }
          })
        } else if (shouldAbort(prevError)) {
          client.query('COMMIT', err => {
            if (err) {
              callback(err.stack, null)
            }
            done()
          })
        }
      }
    })
  })
}