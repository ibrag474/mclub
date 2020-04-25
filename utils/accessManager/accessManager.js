const jwt = require('../jwt/jwt')
const {unauthorizedList} = require('../accessManager/unauthorizedList')

exports.checkToken = (req, res, next) => {
	const token = req.get('token')
	checkJWTBlackList(token, (blocked) => {
		if (!blocked) {
			if (!unauthorizedList[req.method].includes(req.path)) {
				if (token !== "undefined") {
					jwt.decodeToken(token, (err, decoded) => {
						if (!err) {
							req.user = decoded
							next()
						} else {
							res.status(401).json({
								error: {
									expired: true,
									message: 'Token expired.'
								}
							})
						}
					})
				} else {
					res.status(401).json({
						error: {
							message: 'No token.'
						}
					})
				}
			} else {
				next()
			} 
		} else {
			res.status(401).json({
				error: {
					expired: true,
					message: 'Token expired.'
				}
			})
		}
	})
}

function checkJWTBlackList(jwt, callback) {
	const db = require('../db/db')
	const query = {
		text: "SELECT id FROM jwt_blacklist WHERE jwt = $1",
		values: [jwt]
	}
	db.runQuery(query, (err, result) => {
		if (!err) {
			if (result.rowCount == 0) {
				callback(false)
			} else {
				callback(true)
			}
		} else {
			console.log(err)
		}
	})
}
