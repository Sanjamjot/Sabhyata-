// server.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const port = 4000;

app.use(cors());
app.use(bodyParser.json());

app.get("/",(req,res)=>{
  res.send("Hello World")
})

// Store the query data
let queryData = {
  query: ''
};

// Endpoint to set the query
app.post('/api/set-query', (req, res) => {
  const { query } = req.body;
  queryData.query = query;
  res.json({ message: 'Query set successfully', query });
});

// Endpoint to get query data
app.get('/api/get-query', (req, res) => {
  res.json(queryData);
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
