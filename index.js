//1 import express
const express = require('express')
//5 import cors
const cors = require('cors')
//8 import router
const route=require('./router/route')
//2 create a server app using express
const amazonServer = express()
//4 implementing cors
amazonServer.use(cors())
//7implementing middleware
amazonServer.use(express.json())
//3 define port
PORT = 3000 || process.env.PORT

//4 server listen
amazonServer.listen(PORT,()=>{
    console.log("Amazon server listening on the port",PORT);
    
})