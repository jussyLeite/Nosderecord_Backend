import express from  "express";
import cors from  "cors";
import routes from "./routes/index.js";
import routesAuth from "./modules/auth/auth.routes.js";

const app = express();
app.use(express.json());

app.use(cors());
app.use(express.json());
app.use("/api", routes);
app.use("/api",routesAuth);

export default app;