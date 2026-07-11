import express from "express";
import cors from "cors";
import { router } from "./routes/router.js";
import errorMiddleware from "./Middelawere/error.middleware.js";
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", router);
app.use(errorMiddleware);
export default app;

