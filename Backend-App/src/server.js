import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import TaskRouter from "./routes/taskRoutes.js";
import AccountRouter from "./routes/accountRoutes.js";
import ProjectRouter from "./routes/projectRoutes.js";

dotenv.config();

const port = process.env.PORT || 3001;
const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());
app.use(bodyParser.json());
app.use(
  bodyParser.urlencoded({
    extended: true,
  }),
);

app.use("/api/tasks", TaskRouter);
app.use("/api/users", AccountRouter);
app.use("/api/projects", ProjectRouter);
app.listen(port, () => {
  console.log(`app is listening on port ${port}!!`);
});
