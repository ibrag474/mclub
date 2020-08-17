const db = require('../utils/db/db')
const pswdHash = require('../utils/hashPswd')
const jwt = require('../utils/jwt/jwt')
const { errCodes } = require('../errCodes')

exports.login = (email, pswd, callback) => {
  email = email.toLowerCase()
  db.runQueryWithValues("SELECT auth.userid, auth.password, users.email_confirmed, user_role.role FROM auth FULL OUTER JOIN users ON auth.userid = users.userid \
      FULL OUTER JOIN user_role ON auth.userid = user_role.userid WHERE auth.userid = (SELECT userid FROM users WHERE email = $1)", [email], (err, res) => {
      if (!err && res.rowCount == 1) {
        if (res.rows[0].email_confirmed) {
          pswdHash.compare(pswd, res.rows[0].password, (err, match) => {
            if (match) {
                jwt.signToken({ userid: res.rows[0].userid, role: res.rows[0].role }, null, (err, token) => {
                  if (!err) {
                    callback(null, token)
                  }
                })
            } else {
              callback('Incorrect password. Try again.', null)
            }
          })
        } else {
          callback('Your email is not confirmed', {code: errCodes[1]})
        }
      } else {
        callback('Invalid email provided.', null)
      }
    })
}

exports.loginWithFacebook = (data, callback) => {
  data.email = data.email.toLowerCase()
  db.runQueryWithValues('SELECT userid FROM users WHERE email = $1',
    [data.email], (err, res) => {
      if (!err) {
        function login() {
          db.runQueryWithValues("SELECT auth.userid, user_role.role FROM auth FULL OUTER JOIN user_role ON auth.userid = user_role.userid \
          WHERE auth.userid = (SELECT userid FROM users WHERE email = $1)", [data.email], (err, res) => {
            jwt.signToken({ userid: res.rows[0].userid, role: res.rows[0].role }, null, (err, token) => {
              if (!err) {
                callback(null, token)
              }
            })
          })
        }
        if (res.rowCount == 1) {
          login()
          
        } else {
          //create account and login
          const queries = [
            { text: "INSERT INTO users (name, surname, email, regdate, email_confirmed) VALUES($1, $2, $3, NOW(), true)",
            values: [data.first_name, data.last_name, data.email] },
            { text: "INSERT INTO auth (userid) VALUES((SELECT currval('users_userid_seq')))", values: []},
            { text: "INSERT INTO user_role (userid, role) VALUES((SELECT currval('users_userid_seq')), $1)", values: [0]}
          ]
          db.runTransactions(queries, (err, res) => {
            if (!err) {
              login()
            } else {
              console.log(err)
              callback("Failed to save information", null)
            }
          })
        }
      }
    })
}

exports.register = (json, callback) => {
  json.email = json.email.toLowerCase()
  db.runQueryWithValues('SELECT userid FROM users WHERE email = $1',
    [json.email], (err, res) => {
      if (!err) {
        if (res.rowCount == 0) {
          createAccount(json, (err, status) => {
            if (err) callback(err, false)
            else callback(null, status)
          })
        } else {
          callback('Provided email is already in use.', false)
        }
      }
    })
}

exports.confirmEmail = (code, callback) => {
  db.runQueryWithValues('SELECT type, code, userid FROM confirmation_codes WHERE code = $1 AND type = 0', [code], (err, res) => {
    if (!err) {
      if (res.rowCount == 1) {
        const queries = [
          { text: "UPDATE users SET email_confirmed = $1 WHERE userid = $2", values: [true, res.rows[0].userid]},
          { text: "DELETE FROM confirmation_codes WHERE type = 0 AND userid = $1", values: [res.rows[0].userid]}
        ]
        db.runTransactions(queries, (err, res) => {
          if (!err) {
            callback(null, true)
          } else {
            console.log(err)
            callback("Failed save confirmation.", null)
          }
        })
      } else {
        callback("Invalid code provided.", false)
      }
    }
  })
}

exports.resendConfirmationEmail = (email, callback) => {
  db.runQueryWithValues('SELECT userid, email_confirmed FROM users WHERE email = $1', [email], (err, account) => {
    if (!err) {
      if (account.rowCount == 1 && !account.rows[0].email_confirmed) {
        const mailer = require('../utils/mailer/mailer')
        db.runQueryWithValues('SELECT code FROM confirmation_codes WHERE userid = $1 AND type = 0', [account.rows[0].userid], (err, code) => {
          if (!err) {
            if (code.rowCount == 1) {
              mailer.sendEmailConfirmationLink(email, code.rows[0].code)
              callback(null, "The new confirmation code sent successfully.")
            } else {
              const confirmationLink = generateActivationLink(email)
              const query = { 
                text: "INSERT INTO confirmation_codes (type, code, userid) VALUES($1, $2, $3)",
                values: [0, confirmationLink, account.rows[0].userid] 
              }
              db.runQuery(query, (err, result) => {
                if (!err) {
                  mailer.sendEmailConfirmationLink(email, confirmationLink)
                  callback(null, "The new confirmation code sent successfully.")
                } else {
                  callback("Failed to save new confirmation code.", false)
                }
              })
            }
          } else {
            callback("Failed to check if confirmation code is already created.", false)
          }
        })
      } else {
        callback("Provided email is confirmed.", false)
      }
    } else {
      callback("Invalid email provided", false)
    }
  })
}

exports.forgotPassword = (email, callback) => {
  db.runQueryWithValues('SELECT userid, email_confirmed FROM users WHERE email = $1', [email], (err, account) => {
    if (!err) {
      if (account.rowCount == 1 && account.rows[0].email_confirmed) {
        const pswdResetLink = generateActivationLink(email)
        const mailer = require('../utils/mailer/mailer')
        db.runQueryWithValues("SELECT userid, type, code FROM confirmation_codes WHERE userid = $1 AND type = $2", 
        [account.rows[0].userid, 1], (err, code) => {
          if (!err) {
            if (code.rowCount == 1) {
              const query = { 
                text: "UPDATE confirmation_codes SET code = $1 WHERE userid = $2 AND type = 1",
                values: [pswdResetLink, account.rows[0].userid] 
              }
              db.runQuery(query, (err, result) => {
                if (!err) {
                  mailer.sendPswdResetLink(email, pswdResetLink)
                  callback(null, "Password reset code sent successfully.")
                } else {
                  callback("Failed to save password reset code.", false)
                }
              })
            } else {
              const query = { 
                text: "INSERT INTO confirmation_codes (type, code, userid) VALUES($1, $2, $3)",
                values: [1, pswdResetLink, account.rows[0].userid] 
              }
              db.runQuery(query, (err, result) => {
                if (!err) {
                  mailer.sendPswdResetLink(email, pswdResetLink)
                  callback(null, "Password reset code sent successfully.")
                } else {
                  callback("Failed to save password reset code.", false)
                }
              })
            }
          } else {
            callback("Failed to look up for old codes.", false)
          }
        })
      } else {
        callback("Invalid email or email is not confirmed.")
      }
    } else {
      callback("Failed to load account.")
    }
  })
}

exports.resetPassword = (code, password, callback) => {
  db.runQueryWithValues("SELECT userid FROM confirmation_codes WHERE code = $1 AND type = 1", [code], (err, userid) => {
    if (!err) {
      if (userid.rowCount == 1) {
        pswdHash.hash(password, (err, hash) => {
          if (!err) {
            const queries = [
              {text: "UPDATE auth SET password = $1 WHERE userid = $2", values: [hash, userid.rows[0].userid]},
              {text: "DELETE FROM confirmation_codes WHERE userid = $1 AND type = 1", values: [userid.rows[0].userid]}
            ]
            db.runTransactions(queries, (err, result) => {
              if (!err) {
                callback(null, "Password changed successfully")
              } else {
                callback("Failed to change password", false)
              }
            })
          } else {
            callback("Failed to hash password.")
          }
        })
      } else {
        callback("Invalid code provided", false)
      }
    } else {
      callback("Failed to look up for code.", false)
    }
  })
}

function createAccount(json, callback) {
  pswdHash.hash(json.password, (err, hash) => {
    if (hash != null) {
      json.pswdHash = hash
      const confirmationLink = generateActivationLink(json.email)
      const queries = [
        { text: "INSERT INTO users (name, surname, email, regdate, phone) VALUES($1, $2, $3, NOW(), $4)",
        values: [json.name, json.surname, json.email, json.phone] },
        { text: "INSERT INTO auth (userid, password) VALUES((SELECT currval('users_userid_seq')), $1)", values: [json.pswdHash]},
        { text: "INSERT INTO user_role (userid, role) VALUES((SELECT currval('users_userid_seq')), $1)", values: [0]},
        { text: "INSERT INTO confirmation_codes (type, code, userid) VALUES($1, $2, (SELECT currval('users_userid_seq')))",
         values: [0, confirmationLink] }
      ]
      db.runTransactions(queries, (err, res) => {
        if (!err) {
          const mailer = require('../utils/mailer/mailer')
          mailer.sendEmailConfirmationLink(json.email, confirmationLink)
          callback(null, true)
        } else {
          console.log(err)
          callback("Failed to save information", null)
        }
      })
    }
  })
}

function generateActivationLink(email) {
  const crypto = require('crypto')
  const hash = crypto.createHash('sha256')
    .update(email + Date.now())
    .digest('hex')
  return hash
}