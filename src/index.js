 import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import router from './routes/route.js';
const app = express();

const port = process.env.PORT ;
app.use("/",router)
console.log("index")
app.listen(port, () => {
  console.log("App is running on port", port);
});