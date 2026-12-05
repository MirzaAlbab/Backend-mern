import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import { corsOptions } from "./cors-options.js";
import UserRoute from "./routes/UserRoute.js";
import {} from "dotenv/config";
const app = express();
mongoose.connect(process.env.db, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
const db = mongoose.connection;
db.on("error", (error) => console.log(error));
db.once("open", () => console.log("Database Connected..."));

app.use(cors(corsOptions));
app.use(express.json());
app.use(UserRoute);

app.listen(5000, () => console.log("Server up and running..."));
