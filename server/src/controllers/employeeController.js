const Employee = require('../models/Employee');

exports.createEmployee = async (req, res, next) => {
  try {
    const payload = req.body;
    const existing = await Employee.findOne({ email: payload.email });
    if (existing) return res.status(400).json({ message: 'Employee email already exists' });
    const emp = await Employee.create(payload);
    res.status(201).json(emp);
  } catch (err) {
    next(err);
  }
};

exports.getEmployees = async (req, res, next) => {
  try {
    const { search, department, sort = 'desc', page = 1, limit = 20 } = req.query;
    const q = {};
    if (search) q.$or = [{ name: new RegExp(search, 'i') }, { email: new RegExp(search, 'i') }];
    if (department) q.department = department;
    const skip = (page - 1) * limit;
    const employees = await Employee.find(q).sort({ performanceScore: sort === 'desc' ? -1 : 1 }).skip(skip).limit(parseInt(limit));
    const total = await Employee.countDocuments(q);
    res.json({ data: employees, total });
  } catch (err) {
    next(err);
  }
};

exports.getEmployee = async (req, res, next) => {
  try {
    const emp = await Employee.findById(req.params.id);
    if (!emp) return res.status(404).json({ message: 'Not found' });
    res.json(emp);
  } catch (err) {
    next(err);
  }
};

exports.updateEmployee = async (req, res, next) => {
  try {
    const emp = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!emp) return res.status(404).json({ message: 'Not found' });
    res.json(emp);
  } catch (err) {
    next(err);
  }
};

exports.deleteEmployee = async (req, res, next) => {
  try {
    const emp = await Employee.findByIdAndDelete(req.params.id);
    if (!emp) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    next(err);
  }
};

exports.searchEmployees = async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q) return res.json([]);
    const employees = await Employee.find({ $or: [{ name: new RegExp(q, 'i') }, { email: new RegExp(q, 'i') }] }).limit(10);
    res.json(employees);
  } catch (err) {
    next(err);
  }
};
