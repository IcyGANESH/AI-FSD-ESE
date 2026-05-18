const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Employee = require('./models/Employee');
const User = require('./models/User');
const bcrypt = require('bcrypt');

dotenv.config();

const sampleEmployees = [
  { name: 'Alice Johnson', email: 'alice.johnson@example.com', department: 'Engineering', skills: ['React','Node','MongoDB'], performanceScore: 92, experience: 4 },
  { name: 'Bob Lee', email: 'bob.lee@example.com', department: 'Design', skills: ['Figma','UX'], performanceScore: 85, experience: 3 },
  { name: 'Carla Ruiz', email: 'carla.ruiz@example.com', department: 'Sales', skills: ['Negotiation','CRM'], performanceScore: 78, experience: 5 },
  { name: 'Daniel Kim', email: 'dan.kim@example.com', department: 'Engineering', skills: ['Python','ML'], performanceScore: 95, experience: 6 },
  { name: 'Eva Green', email: 'eva.green@example.com', department: 'HR', skills: ['Recruiting','Onboarding'], performanceScore: 88, experience: 2 }
];

const seed = async () => {
  try {
    await connectDB();
    await Employee.deleteMany({});
    await Employee.insertMany(sampleEmployees);
    await User.deleteMany({});
    const hash = await bcrypt.hash('Admin@123', 10);
    await User.create({ name: 'Admin', email: 'admin@example.com', password: hash });
    console.log('Seed complete');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
