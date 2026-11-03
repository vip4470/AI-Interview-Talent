import "./config/env.js";
import { connectDB } from "./db/index.js";
import { app } from "./app.js";

const port = process.env.PORT || 5000;

await connectDB();

app.listen(port, () => {
  if (process.env.NODE_ENV === "development") {
    console.log(`running on http://localhost:${port}/`);
  } else {
    console.log(`running on https://interviewtalent.onrender.com/`);
  }
});
