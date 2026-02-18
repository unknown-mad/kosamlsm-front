const express = require('express');
const { exec } = require('child_process');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

app.post('/deploy', (req, res) => {
  exec('/home/ubuntu/PeDayLMS/deploy.sh', (err, stdout, stderr) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Deployment failed');
    }
    console.log(stdout);
    res.send('Deployed successfully');
  });
});

app.listen(3001, () => console.log('Webhook listening on port 3001'));
