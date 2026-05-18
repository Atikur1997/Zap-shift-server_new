const express = require("express");
const cors = require("cors");
const app = express();
const port = process.env.PORT || 3000;

//middleware
app.use(cors());
app.use(express.json());
require("dotenv").config();

app.get("/", (req, res) => {
  res.send("Zap is shifting shifting.......");
});
app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
