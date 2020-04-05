const unauthorizedList = {
	GET: [
		"/adverts/search",
		"/adverts",
		"/adverts/advert"
	],
	
	POST: [
		"/auth/login",
		"/auth/register",
		"/auth/confirm_email",
		"/auth/resend_email_confirmation"
	],
	
	PUT : [],
	
	DELETE: []
}

exports.unauthorizedList = unauthorizedList