const express = require("express");
const path = require("path");

const app = express();

// Serve React build
app.use(express.static(path.join(__dirname, "build")));

// Catch-all route
app.get("*", (req, res) => {
  res.sendFile(path.resolve(__dirname, "build", "index.html"));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server started on port ${PORT}`);
});