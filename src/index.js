import express from "express";
import dotenv from "dotenv";
import db_connection from "./db/database.js";

dotenv.config();
const app = express();
await db_connection();
app.use(express.json());

// routes
import item_routes from "./routes/item.route.js";
app.use("/api/v1/item", item_routes);

const PORT=process.env.PORT || 8001;

app.listen(PORT, () => {
    console.log(`Server is running at port number: ${PORT}`);
});