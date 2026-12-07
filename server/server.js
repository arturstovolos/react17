const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;
const dataFile = path.join(__dirname, "data.json");

app.use(cors());
app.use(express.json());

app.post("/api/data", (req, res) => {
  const postData = req.body;

  let data = [];
  if (fs.existsSync(dataFile)) {
    const fileContent = fs.readFileSync(dataFile, "utf8");
    if (fileContent.trim() !== "") {
      data = JSON.parse(fileContent);
    }
  }

  data.push(postData);
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2), "utf8");

  console.log("Отримано дані від клієнта:", postData);
  res.json({ message: "Дані успішно отримано на сервері" });
});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
