const unauthorizedList = {
	GET: [
		"/api/adverts/search",
		"/api/adverts",
		"/api/adverts/advert",
		"/api/adverts/latest",
		"/api/adverts/categories"

	],
	
	POST: [
		"/api//auth/facebook",
		"/api//auth/login",
		"/api//auth/register",
		"/api//auth/confirm_email",
		"/api//auth/resend_email_confirmation",
		"/api//auth/forgot_password",
		"/api//auth/reset_password"
	],
	
	PUT : [],
	
	DELETE: []
}

exports.unauthorizedList = unauthorizedList
