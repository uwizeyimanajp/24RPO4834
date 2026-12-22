const { Op } = require('sequelize');
const Employee = require('../models/Employee');

const pageSize = 5;

function getFormValues(body = {}) {
  return {
    empcode: body.empcode || '',
    f_name: body.f_name || '',
    l_name: body.l_name || '',
    gender: body.gender || '',
    dateofbirth: body.dateofbirth || '',
    email: body.email || '',
    phone: body.phone || '',
    department: body.department || '',
    position: body.position || '',
    salary: body.salary || '',
    datehired: body.datehired || '',
    address: body.address || '',
  };
}

exports.dashboard = async (req, res) => {
  try {
    const [total, ict, eee, civil] = await Promise.all([
      Employee.count(),
      Employee.count({ where: { department: 'ICT' } }),
      Employee.count({ where: { department: 'EEE' } }),
      Employee.count({ where: { department: 'Civil Engineering' } }),
    ]);

    res.render('employees/dashboard', {
      title: 'Dashboard',
      activePage: 'dashboard',
      stats: { total, ict, eee, civil },
      message: req.query.message || '',
      error: req.query.error || '',
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.registrationPage = (req, res) => {
  res.render('employees/register', {
    title: 'Employee Registration',
    activePage: 'register',
    formEmployee: getFormValues(),
    message: req.query.message || '',
    error: req.query.error || '',
  });
};

exports.listEmployees = async (req, res) => {
  try {
    const search = (req.query.search || '').trim();
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);

    const where = search ? {
      [Op.or]: [
        { empcode: { [Op.like]: `%${search}%` } },
        { f_name: { [Op.like]: `%${search}%` } },
        { l_name: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
        { department: { [Op.like]: `%${search}%` } },
      ],
    } : {};

    const result = await Employee.findAndCountAll({
      where,
      order: [['empcode', 'ASC']],
      limit: pageSize,
      offset: (page - 1) * pageSize,
    });

    res.render('employees/records', {
      title: 'Employee Records',
      activePage: 'records',
      employees: result.rows,
      search,
      currentPage: page,
      totalPages: Math.max(Math.ceil(result.count / pageSize), 1),
      message: req.query.message || '',
      error: req.query.error || '',
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.createEmployee = async (req, res) => {
  try {
    await Employee.create(getFormValues(req.body));
    res.redirect('/employees/register?message=Employee registered successfully');
  } catch (error) {
    res.redirect(`/employees/register?error=${encodeURIComponent(error.message)}`);
  }
};

exports.editEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByPk(req.params.empcode);
    if (!employee) return res.redirect('/employees/records?error=Employee not found');

    res.render('employees/edit', {
      title: 'Edit Employee',
      activePage: 'records',
      formEmployee: employee.toJSON(),
      message: '',
      error: '',
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByPk(req.params.empcode);
    if (!employee) return res.redirect('/employees/records?error=Employee not found');

    const values = getFormValues(req.body);
    delete values.empcode;
    await employee.update(values);
    res.redirect('/employees/records?message=Employee updated successfully');
  } catch (error) {
    res.redirect(`/employees/${encodeURIComponent(req.params.empcode)}/edit?error=${encodeURIComponent(error.message)}`);
  }
};

exports.deleteEmployee = async (req, res) => {
  try {
    const deleted = await Employee.destroy({ where: { empcode: req.params.empcode } });
    const message = deleted ? 'Employee deleted successfully' : 'Employee not found';
    res.redirect(`/employees/records?message=${encodeURIComponent(message)}`);
  } catch (error) {
    res.redirect(`/employees/records?error=${encodeURIComponent(error.message)}`);
  }
};
