


const path = require('path');
const express = require('express');
const app = express();

//parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//static
app.use(express.static(path.join(__dirname, 'public')));

//routers
const userRouter = require('./routes/users');
app.use('/', userRouter);

//health
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'COMP3123 exec05 server is running' });
});

//404
app.use((req, res) => res.status(404).json({ error: 'Not Found' }));

//error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

const PORT = process.env.PORT || 8089;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));

module.exports = app;

