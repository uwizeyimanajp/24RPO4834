const express = require('express');
const employeeController = require('../controllers/employeeController');

const router = express.Router();

router.get('/employees/dashboard', employeeController.dashboard);
router.get('/employees/register', employeeController.registrationPage);
router.post('/employees/register', employeeController.createEmployee);
router.get('/employees/records', employeeController.listEmployees);
router.get('/employees/:empcode/edit', employeeController.editEmployee);
router.post('/employees/:empcode/update', employeeController.updateEmployee);
router.post('/employees/:empcode/delete', employeeController.deleteEmployee);

module.exports = router;
