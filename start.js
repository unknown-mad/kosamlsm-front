const { exec } = require("child_process");
const path = require("path");
const bs = require("browser-sync").create();

// 1️⃣ Build React
console.log("🔄 Building React app...");
exec("npm run build", (err, stdout, stderr) => {
  if (err) {
    console.error("❌ Build error:", err);
    return;
  }
  console.log(stdout);

  // 2️⃣ Start Node server
  console.log("🚀 Starting Node server...");
  require(path.join(__dirname, "server.js"));

  // 3️⃣ Start BrowserSync to watch build folder and auto reload browser
  bs.init({
    proxy: "http://localhost:5000", // Node server port
    files: ["build/**/*.*"],        // Watch all files in build folder
    open: true,
    port: 3001,                      // BrowserSync UI port
    notify: false
  });
});
