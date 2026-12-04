# User-auth-and-file-upload
A secure RESTful API built with Node.js, Express and MongoDB. It covers the full account lifecycle: registration, email verification, login, password recovery, profile management and profile picture uploads.

README
 · MD


Authentication and User Account Management API
A secure RESTful API built with Node.js, Express and MongoDB. It covers the full account lifecycle: registration, email verification, login, password recovery, profile management and profile picture uploads.

Features
Registration: users sign up with their full name, email, password and confirm password. Requests are validated with Joi, emails must be unique, and passwords are hashed with bcrypt before they are saved.
Email verification: a six-digit OTP is generated, stored in MongoDB with a five-minute expiry, and sent through Brevo. The OTP is invalidated after successful verification.
Authentication: verified users log in with their email and password and receive a JWT. Middleware protects private routes.
Password management: forgot-password and reset-password use expiring, single-use OTPs. Authenticated users can change their password by confirming the current one.
Profile management: authenticated users can view and update their profile. Passwords and OTPs are never returned.
Profile pictures: uploads are handled with Multer, limited to JPEG, PNG and WebP under 2MB, and stored on Cloudinary. The image URL and public ID are saved in MongoDB, and the previous image is deleted from Cloudinary when a user replaces it.
Tech Stack
Node.js, Express, MongoDB, Mongoose, Joi, JWT, bcrypt, Brevo, Multer, Cloudinary

Getting Started
Clone the repository and install dependencies:
bash
git clone <your-repo-url>
cd <project-folder>
npm install
Copy .env.example to .env and fill in your own values.
Start the server:
bash
npm start
Environment Variables
See .env.example for the full list of variable names. They cover the server port, MongoDB connection string, JWT secret, Brevo credentials and Cloudinary credentials. Never commit your real .env file.

API Endpoints
Method	Endpoint	Description	Auth
POST	/api/auth/register	Register a new user	No
POST	/api/auth/send-otp	Send verification OTP	No
POST	/api/auth/verify-otp	Verify email OTP	No
POST	/api/auth/login	Log in a user	No
POST	/api/auth/forgot-password	Request password reset OTP	No
POST	/api/auth/reset-password	Reset forgotten password	No
PATCH	/api/auth/change-password	Change existing password	Yes
GET	/api/users/profile	Get user profile	Yes
PATCH	/api/users/profile	Update user profile	Yes
PATCH	/api/users/profile-picture	Upload or replace profile picture	Yes
Protected routes require the header Authorization: Bearer <token>.

Profile Picture Upload
Send a PATCH request to /api/users/profile-picture as multipart/form-data with the image in a field named image.

Accepted formats: JPEG, PNG, WebP
Maximum size: 2MB
Uploading a new picture deletes the previous one from Cloudinary.
Security
Secrets are stored in environment variables.
Passwords are hashed with bcrypt, and OTPs are never stored in plain text.
Sensitive fields are never exposed in API responses.
Errors return appropriate HTTP status codes.
