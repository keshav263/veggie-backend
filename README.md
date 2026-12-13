# veggie-backend

Express and MongoDB API for veggie-app, a grocery store app. It handles sign-in, products and categories, stock, the user profile with addresses and saved items, image uploads, and an admin area.

## Status

A personal project. It is not deployed as a public service. The payments route is experimental test code and is not a working checkout.

## Features

- **Authentication:** sign-up and sign-in with an email address or a phone number, plus Google and Facebook sign-in. Tokens are issued as JWTs.
- **Phone numbers:** a route for verifying a phone number, which uses Twilio. It needs TWILIO_AUTH_TOKEN.
- **Products and categories:** product and category records that the app browses and searches.
- **Stock:** a route for stock data.
- **User data:** the profile, addresses, cards, cart, and bookmarks for each user.
- **Image uploads:** images are uploaded to AWS S3 through multer-s3.
- **Admin:** routes that are restricted by an admin middleware.
- **Payments (experimental):** a Stripe route with a checkout endpoint and a card payment endpoint. The checkout route uses a hardcoded test card source and the payment route uses a fixed amount, so treat them as scaffolding.

## Stack

- Node.js with Express 4
- MongoDB with Mongoose 5
- AWS SDK for S3, with multer-s3 for uploads
- Stripe for the payments route
- node-config for settings
- body-parser for JSON requests

## Routes

- /auth
- /user
- /stock
- /images
- /phoneNumber
- /admin
- /payments

## Configuration

Settings come from node-config (config/default.json and config/custom-environment-variables.json). The JWT private key is read from the environment variable Auth_jwtPrivateKey. The other values this code reads from the environment are:

- PORT: the port to listen on. Defaults to 3000.
- AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY: credentials for the S3 bucket used by image uploads
- TWILIO_AUTH_TOKEN: used by the phone number route
- STRIPE_SECRET_KEY: Stripe secret key, used by the payments route

The MongoDB connection is set in index.js. Point it at your own database before running the app.

## Running it

You need Node.js and a MongoDB database.

~~~
npm install
export Auth_jwtPrivateKey=a_long_random_value
export PORT=3000
npm start
~~~

## Notes

- The app used to ship a hardcoded Stripe test key in services/payments.js. It has been removed. If you ever committed a key, revoke it.
