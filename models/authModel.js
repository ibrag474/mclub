const db = require('../utils/db/db')
const pswdHash = require('../utils/hashPswd')
const jwt = require('../utils/jwt/jwt')

exports.login = (email, pswd, callback) => {
  db.runQueryWithValues("SELECT auth.userid, auth.password FROM auth FULL OUTER JOIN users ON auth.userid = users.userid \
      WHERE auth.userid = (SELECT userid FROM users WHERE email = $1)", [email], (err, res) => {
      if (!err && res.rowCount == 1) {
        pswdHash.compare(pswd, res.rows[0].password, (err, match) => {
          if (match) {
            jwt.signToken({ userid: res.rows[0].userid }, null, (err, token) => {
              if (!err) {
                generateActivationLink(email)
                callback(null, token)
              }
            })
          } else {
            callback('Incorrect password. Try again.', null)
          }
        })
      } else {
        callback('Invalid email provided.', null)
      }
    })
}

exports.register = (json, callback) => {
  db.runQueryWithValues('SELECT userid FROM users WHERE email = $1',
    [json.email], (err, res) => {
      if (!err) {
        if (res.rowCount == 0) {
          createAccount(json, (err, status) => {
            if (err) console.log(err)
            callback(null, status)
          })
        } else {
          callback('Provided email is already in use.', false)
        }
      }
    })
}

function createAccount(json, callback) {
  db.runQueryWithValues('INSERT INTO users (name, surname, email, regdate, phone) VALUES($1, $2, $3, NOW(), $4) RETURNING userid',
    [json.name, json.surname, json.email, json.phone],
    (err, res) => {
      if (!err) {
        const userid = res.rows[0].userid
        pswdHash.hash(json.password, (err, hash) => {
          if (hash != null) {
            json.pswdHash = hash
            db.runQueryWithValues('INSERT INTO auth (userid, password) VALUES($1, $2)', [userid, json.pswdHash], (err, res) => {
              if (err) {
                db.runQueryWithValues('DELETE FROM users WHERE userid = $1', [userid], (err, res) => { })
                callback(err, false)
              } else {
                db.runQueryWithValues('INSERT INTO user_role (userid, role) VALUES($1, $2)', [userid, 0], (err, res) => {
                  if (err) {
                    db.runQueryWithValues('DELETE FROM users WHERE userid = $1', [userid], (err, res) => { })
                    db.runQueryWithValues('DELETE FROM auth WHERE userid = $1', [userid], (err, res) => { })
                    callback(err, false)
                  } else {
                    callback(null, true)
                  }
                })
              }
            })
          }
        })
      } else {
        callback(err, false);
      }
  })
}

function generateActivationLink(email) {
  const crypto = require('crypto')
  const hash = crypto.createHash('sha256')
    .update(email + Date.now())
    .digest('hex');
  console.log(hash)
}