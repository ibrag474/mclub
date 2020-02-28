const unauthorizedList = {
	GET: [
		"/api/adverts/search",
		"/api/adverts",
		"/api/adverts/advert"
	],
	
	POST: [
		"/api/auth/login",
		"/api/auth/register",
		"/api/auth/activation"
	],
	
	PUT : [],
	
	DELETE: []
}

exports.unauthorizedList = unauthorizedList