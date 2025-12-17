const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send({
    msg: "Access blocked due to inappropriate or sexual content searches that violate our guidelines.",
  });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
