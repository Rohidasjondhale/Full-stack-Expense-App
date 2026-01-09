const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const sequelize = require("./utils/db");
const expenseRoutes = require("./routes/expenseRoutes");

const app = express();


app.use(cors());
app.use(bodyParser.json());


app.use(expenseRoutes);


sequelize.sync()
  .then(() => {
    app.listen(3000, () => console.log("Server running on port 3000"));
  })
  .catch(err => console.log(err));
