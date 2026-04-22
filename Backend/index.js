const express = require("express");
const app = express();
const port = 8080;

app.use(express.urlencoded({ extended: true })); //for form => simple data using input in form
app.use(express.json()); //for hoppscotch => json data
app.listen(port, () => {
  console.log(`listening to port ${port}`);
});

app.get("/register", (req, res) => {
  let { user } = req.query;
  res.send(`standard GET response, ${user}`);
});

app.post("/register", (req, res) => {
  let { user, password } = req.body;
  res.send(`standard POST response , ${user} and ${password}`);
});
