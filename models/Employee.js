const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Employee = sequelize.define('Employee', {
  empcode: {
    type: DataTypes.STRING(20),
    allowNull: false,
    primaryKey: true,
    unique: true,
  },
  f_name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  l_name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  gender: {
    type: DataTypes.ENUM('male', 'female'),
    allowNull: false,
  },
  dateofbirth: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  department: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  position: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  salary: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
  },
  datehired: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  address: {
    type: DataTypes.STRING,
    allowNull: false,
  },
}, {
  tableName: 'employees',
  timestamps: true,
  hooks: {
    beforeCreate: async (employee) => {
      if (!employee.empcode) {
        const lastEmployee = await Employee.findOne({
          order: [['empcode', 'DESC']],
        });

        let nextNumber = 1;
        if (lastEmployee) {
          const match = lastEmployee.empcode.match(/EMP-(\d+)/);
          if (match) nextNumber = Number(match[1]) + 1;
        }

        employee.empcode = `EMP-${String(nextNumber).padStart(3, '0')}`;
      }
    },
  },
});

module.exports = Employee;
