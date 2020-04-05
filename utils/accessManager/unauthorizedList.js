const unauthorizedList = {
	GET: [
		"/adverts/search",
		"/adverts",
		"/adverts/advert"
	],
	
	POST: [
		"/auth/login",
		"/auth/register",
		"/auth/confirm_email"
	],
	
	PUT : [],
	
	DELETE: []
}

exports.unauthorizedList = unauthorizedList