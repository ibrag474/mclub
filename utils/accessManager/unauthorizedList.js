const unauthorizedList = {
	GET: [
<<<<<<< HEAD
		"/api/adverts/search",
		"/api/adverts",
		"/api/adverts/advert"
=======
		"/adverts/search",
		"/adverts",
		"/adverts/advert",
		"/adverts/latest",
		"/adverts/categories"
>>>>>>> development
	],
	
	POST: [
		"/api/auth/login",
		"/api/auth/register",
        "/api/auth/confirm_email",
		"/api/auth/resend_email_confirmation",
		"/api/auth/forgot_password",
		"/api/auth/reset_password"
	],
	
	PUT : [],
	
	DELETE: []
}

exports.unauthorizedList = unauthorizedList
