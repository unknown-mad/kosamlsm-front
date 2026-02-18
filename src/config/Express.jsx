const Express = require('express');
const app = Express();

// Enable CORS for all routes
app.use((req, res, next) => {
  req.header('Access-Control-Allow-Origin', 'https://lms.peday.money');
  // req.header('Access-Control-Allow-Origin', 'http://192.168.0.156:8090');
    // req.header('Access-Control-Allow-Origin', 'http://206.189.140.173:5000');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// Your routes and other middleware go here

const PORT = 8095;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

export default Express;