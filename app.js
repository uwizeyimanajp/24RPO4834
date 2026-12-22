const express = require('express');
const path = require('path');
const userRoutes = require('./routes/userRoutes');
const employeeRoutes = require('./routes/employeeRoutes');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/api', userRoutes);
app.use(employeeRoutes);

app.get('/', (req, res) => {
  res.redirect('/employees/dashboard');
});

module.exports = app;
