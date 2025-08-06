//npm i json-server@0.17.4
// 1, imort Json Server file
const jsonServer =require("json-server")

//2. Create Server

const RBServer = jsonServer.create() // Returns an Express Server

//middleware is a function which have ability to break the request and response cycle
//5. Create a middleware to handle the request
 const middlewares = jsonServer.defaults()

//7. setup path to store data
const router = jsonServer.router('db.json') // db.json is the file where data is stored

//6. Use the middleware in the server
RBServer.use(middlewares)
RBServer.use(router)    

//3. Set port number for the server

const PORT = 4000 || process.env.PORT

//4. Listen to the request from the frontend to resolve the request

RBServer.listen(PORT,()=>{
    console.log(`Server running succesfully atport number ${PORT}`);
    
})

