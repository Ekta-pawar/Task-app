import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import connectDB from "./Config/db.js";

const PORT = process.env.PORT || 505;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`server is running on port ${PORT}`);
    });
});