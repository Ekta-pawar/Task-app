import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import { dbConnect } from "./Config/db.js";

const PORT = process.env.PORT || 505;

dbConnect().then(() => {
    app.listen(PORT, () => {
        console.log(`server is running on port ${PORT}`);
    });
});