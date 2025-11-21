const express = require('express');
const cors = require('cors');
const departmentsRoutes = require('./routes/departments');
const employeesRoutes = require('./routes/employees');
const errorHandler = require('./middlewares/errorHandler');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/departments', departmentsRoutes);
app.use('/api/employees', employeesRoutes);

app.use(errorHandler);

module.exports = app;
