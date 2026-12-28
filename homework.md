1.Create a repository.
2.Initialize the repository.
3.Learn about node_modules, package.json and package-lock.json.
4.Install Express.
5.Create a server.
6.Make the server listen on port 7777.
7.Write a request handler for /test and /hello.
8.Install nodemon and update the scripts in package.json.
9.What are dependencies?
10.What is the use of -g in npm install?
11.What is the difference between the caret (^) and the tilde (~) in version numbers?


-initialize git
-.gitignore
- create a remote repo on github
- push all code to remote origin
- play with routes and route extensions ex./hello,/,hello/2,/xyz
- Order of the routes matter a lot
- Install Postman app and make a workplace/collection > test API call
- Write logic to handle GET,POST,PATCH,DELETE API Calls and test them on Postman
- Explore routing and use of ?,+,(),* in the routes
- Use of regex ion routes /a/, /.*fly$/
- Reading the query params in the routes
- Reading the dynamic routes


- Multiple Route Handlers-Play  with the code
- next();
- next function and errors along with res.send()
- app.use("/user",rH,[rH2,rH3,rH4,rH5]);
- what is a middleware?Why do we need it?
- how express js basically handles request behind the scenes
- diffrence between app.use and app.all
- write a dummy auth middleware for all user routes,except /user/login
- error handling using app.use("/",(err,req,res,next){});
 
//episode -06

 - create a free cluster on MangoDB official website (Mongo Atlas)
 - Install mongoose libray
 - connect your application to the database "Connection-url"/devTinder
 - call the connectDB function and connect to databse before starting application 7777
 - create user schema and user model
 - create post /signup API to add data to database
 - push some documents using API calls from postman

// episode -07

 - difference between json and js object
 - Add the express.json() middleware to your app
 - Make your signup API dynamic to receive data from the end user 
 - User.findOne() duplicate email Id, which one documents returned
 - API- Get user by email
 - API- Feed API - GET /feed - get all the users from the database
 - API - get user by ID
 - Create a delete user API
 - difference between Patch and put
 - API - Update a user
 - Explore the Mongoose Documentaion for model methods
 - what are options model.findOneAndUpdate method, explore more about it
 - update user with reference with email id

 - explore schematype options fron the documention
 - add required,unique,lowecase,min,minLength,tim
 - Add default
 - Create a cutsom validate function function for gender
 - Improve the DB schema- PUT all appropiate validation on each field in schema
 - Add timestamps to the userSchema
 - API level validation on patch request and signup post api
 - Data Sanitizing - add API validation for each feild
 - Install validator
 - Explore validator libray function and use Use validator function password,email,url
 - NEVER Trust body request

 - validate data in signup API
 - Install bcrypt package
 - Create PasswordHash using bcrypt.hash and save the user is excrupted password
 - create login API
 - compare password and througth error if email and password is invalid

 
 episode-10

 - install cookie-parser
 - just send a dummy cookie to user
 - create GET /profile API and check if you get the cookie back
 - install jsonwebtoken
 - IN login API, after email and password validation, create a jwt token and send it to user in cookie
 - read the cookie insde your profile API and find the logged in user
 - userAuth Middleware
 - Add the userAuth middle ware in profile API and a new sendConnectionRequest API
 - Set the expiry of jwt token and cookies to 7 days
 - Create userSchema method to getJWT()
 - Create userSchema method to comparePassword(passwordInputByUser)

 - Explore tinder APIs
 - create a list of all APIs
 - Group multiple routes under respective routes
- read documention for express.router
- create routes folder for managing auth,profile,request routes
- create authRouter, profileRouter, requestRouter
- Import these routers in app.js
- Create Post /logout API
- create PATCH /profile/edit
- create PATCH /profile/password API=>forget password API
- Make you validate all data in every  POST, PATCH apis
 
  Episode-12
- Create connection request schema
- Send connection Request API
- Proper validation of Data
- Think about ALL corner cases
- $or query $and query in mongoose 
- schema.pre("save") function
- Read more about indexes in MongoDB
- Why do we need  index in DB?
- What is the advantage and disadvantage of creating?
- Read this article about compond indexe
- ALWAYS THINK CORNER CASE

Episode-13
- write code with proper validations for POST /request/review/:status/:requestId
- Thougth process -POST vs GET
- Read about ref and populate
- Create GET /user/requests/received with all checks
- Create GET user/connections

Episode-14
- Create GET /feed API
- Explore the $nin, $and, $ne  and others query operators
- pagination
  

// Notes
  /feed?page=1&limit=10  ==>1-10  ==> .skip(0) & .limit(10)
  /feed?page=2&limit=10  ==>11-20  ==> .skip(10) & .limit(10)
  /feed?page=3&limit=10  ==>21-30  ==>  .skip(20) & .limit(10)

  skip=(page-1)*limit;