import express from "express";
import cors from "cors";
import "dotenv/config";
import DBConnected from "./database/db.js";
import router from "./routes/index.js";

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

DBConnected();

app.use(router)

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})