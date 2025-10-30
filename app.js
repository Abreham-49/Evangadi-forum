const express = require('express');
const cors= require("cors")
const app = express();
require ('dotenv').config();
const port=5500;

app.use(cors());

const dbconnection = require('./db/dbConfig');


//importing user routes
const userRoute = require('./routes/userRoute');
//importing questionRoute
 const questionRoute = require('./routes/questionRoute');
 const answerRoute= require("./routes/answerRoute")

//middleware
app.use(express.json());

//using user routes
app.use("/api/users", userRoute);

 app.use("/api/questions",questionRoute);

 app.use("/api/answers",answerRoute);

// Answer route middleware

async function start(){
    try {
      const result = await dbconnection.execute("select 'test'");
      await app.listen(port);
      console.log("Database connected successfully");
      console.log(`Server is running on port ${port}`);
    } catch (error) {
      console.log(error.message);
    }
}

start();


