import dotenv from "dotenv";
dotenv.config();

import { connectDB } from "./src/config/connectDB.js";
import { app } from "./src/app.js";
import authRoutes from "./src/routes/auth.routes.js";
const PORT = process.env.PORT || 8000;
let isDBConnected = false;

app.use("/auth", authRoutes);
connectDB()
  .then(() => {
    isDBConnected = true;
    app.listen(PORT, () => {
      console.log(`server is running on port: ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("FAILED TO CONNECT MONGO-DB! can't start server", error);
    process.exit(1);
  });
