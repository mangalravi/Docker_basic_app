const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.json([
    {
      id: 1,
      name: "John ",
      age: 30,
    },
    {
      id: 2,
      name: "Jane Smith",
      age: 28,
    },
    {
      id: 3,
      name: "Alice Johnson",
      age: 25,
    },
    {
      id: 4,
      name: "Bob Brown",
      age: 32,
    },
    {
      id: 5,
      name: "Charlie Davis",
      age: 27,
    },
    {
      id: 6,
      name: "David Wilson",
      age: 31,
    },
    {
      id: 7,
      name: "Emily Thompson",
      age: 29,
    },
    {
      id: 8,
      name: "Frank Miller",
      age: 33,
    },
    {
      id: 9,
      name: "Grace Lee",
      age: 35,
    },
    {
      id: 10,
      name: "Hannah Brown",
      age: 34,
    },
  ]);
});
app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
