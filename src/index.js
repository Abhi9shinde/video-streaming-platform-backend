// require("dotenv").config({ path: "./env" }); this is ugly method as it breaks consistency of the code

import connectDB from "./db/index.js";
import dotenv from "dotenv";

dotenv.config({ path: "./env" });

connectDB();

// THIS IS ONE APPROACH TO CONNECT TO DATABASE BUT IT MAKES THE CODE CROWDED AND HARD TO READ
// import express from "express";
// const app = express();

// (async () => {
//   try {
//     await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`);
//     app.on("error", (error) => {
//       console.error(error);
//       throw error;
//     });

//     app.listen(process.env.PORT, () => {
//       console.log(`Server is running on port ${process.env.PORT}`);
//     });
//   } catch (error) {
//     console.error(error);
//   }
// })();
