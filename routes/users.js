const express = require('express');
const fs = require('fs');
const path = require('path');

const routerUser = express.Router();
const USER_FILE = path.join(__dirname, '..', 'user.json');

//home 
routerUser.get('/home', (req, res) => {
  const filePath = path.join(__dirname, '..', 'public', 'home.html');
  res.sendFile(filePath);
});

//profile
routerUser.get('/profile', (req, res, next) => {
  fs.readFile(USER_FILE, 'utf-8', (err, data) => {
    if (err) return next(err);
    try {
      res.json(JSON.parse(data));
    } catch (e) {
      next(e);
    }
  });
});

//login 
routerUser.post('/login', (req, res, next) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: 'username and password are required' });
  }

  fs.readFile(USER_FILE, 'utf-8', (err, data) => {
    if (err) return next(err);
    try {
      const user = JSON.parse(data);
      if (user.username === username && user.password === password) {
        return res.json({ status: true, message: 'User logged in successfully' });
      }
      return res.status(401).json({ status: false, message: 'Invalid username or password' });
    } catch (e) {
      next(e);
    }
  });
});

//logout
routerUser.get('/logout', (req, res) => {
  const username = req.query.username || 'User';
  res.set('Content-Type', 'text/html');
  res.send(`<b>${username} successfully logout.</b>`);
});

module.exports = routerUser;
