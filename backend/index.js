require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const mongoose = require(`mongoose`);
const cors = require("cors");
const taskRoutes = require("./routes/crudRoute");
const authRoutes = require("./routes/authRoute");
const app = express();

app.use(express.json());
app.use(cors());

app.use(morgan("dev"));

app.use("/api/auth", authRoutes);
app.use("/api/crud", taskRoutes);

mongoose
  .connect(process.env.DB_URI)
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log(
        `Running in PORT ${process.env.PORT} and connected to database`
      );
    });
  })
  .catch((error) => {
    console.error(error.message);
  });
