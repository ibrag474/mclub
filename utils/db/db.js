const { Pool } = require('pg')

const pool = new Pool({
  user: 'userapi',
  host: 'localhost',
  database: 'mclub',
  password: 'mclubApipswd2020',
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
  (async () => {
    const client = await pool.connect()

    try {
      await client.query('BEGIN')
      for (let i = 0; i < queryArray.length; i++) {
        await client.query(queryArray[i])
      }
      await client.query('COMMIT')
      callback(null, true)
    } catch (e) {
      await client.query('ROLLBACK')
      throw e
    } finally {
      client.release()
    }
  })().catch(e => {
    callback(e.stack, null)
  })
}
