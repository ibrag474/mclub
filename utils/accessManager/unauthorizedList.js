const unauthorizedList = {
	GET: [
		"/api/adverts/search",
		"/api/adverts",
		"/api/adverts/advert"
	],
	
	POST: [
		"/auth/login",
		"/auth/register",
		"/auth/confirm_email",
		"/auth/resend_email_confirmation",
		"/auth/forgot_password",
		"/auth/reset_password"
	],
	
	PUT : [],
	
	DELETE: []
}

exports.unauthorizedList = unauthorizedList