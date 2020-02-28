const jwt = require('../jwt/jwt')
const {unauthorizedList} = require('../accessManager/unauthorizedList')

exports.checkToken = (req, res, next) => {
    const token = req.get('token')
	if (!unauthorizedList[req.method].includes(req.path)) {
		if (token != null) {
			jwt.decodeToken(token, (err, decoded) => {
				if (!err) {
					req.user = decoded
					next()
				} else {
					res.status(401).json({
						error: {
							expired: true,
							message: 'Token expired'
						}
					})
				}
			})
		} else {
			res.status(401).json({
				error: {
					message: 'Not token.'
				}
        	})
		}
    } else {
		next()
	} 
}