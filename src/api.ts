import express from "express";
import cors from "cors";
import nocache from "nocache";
import helmet from "helmet";
import morgan from "morgan";
import path from "path";

import apiV1 from "./api-v1/index";
import * as errorHandler from "./helpers/errorHandler";
import home from "./home";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(nocache());
app.use(morgan("dev"));

// serve /images/logo.png from projectRoot/public/images/logo.png
app.use("/images", express.static(path.join(__dirname, "../public/images")));

// mount routes
app.use("/", home);
app.use("/api", apiV1);

// (optional) relax CSP if you keep Bootstrap CDN in your HTML
app.use(
  helmet({
    contentSecurityPolicy: {
      useDefaults: true,
      directives: {
        "script-src": ["'self'", "https://cdn.jsdelivr.net"],
        "style-src": ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net"],
        "img-src": ["'self'", "data:"]
      }
    }
  })
);

app.use(errorHandler.notFound);
app.use(errorHandler.internalServerError);

export default app;