import { app } from "./app.js";
import { connectDB } from "../db/index.js"
import dotenv from "dotenv";

dotenv.config({
  path: "./.env",
});

const PORT = 3001;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on PORT ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to the database", err);
  });
