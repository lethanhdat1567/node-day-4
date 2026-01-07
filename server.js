import dotenv from "dotenv";
dotenv.config();

import express from "express";

import responseFormat from "./src/middlewares/responseFormat.js";
import notFoundHandler from "./src/middlewares/notFoundHandler.js";
import exceptionHandler from "./src/middlewares/exceptionHandler.js";
import { apiRateLimiter } from "./src/middlewares/rateLimiter.js";
import router from "./src/routes/index.js";

const app = express();
const port = 3000;

app.use(express.json());
app.use(responseFormat);
app.use(apiRateLimiter);

app.use(router);

app.use(notFoundHandler);
app.use(exceptionHandler);

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
