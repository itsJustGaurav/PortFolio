require('dotenv').config();
const mongoose = require('mongoose');
const { Project, Service, Skill } = require('./models');
const data = require('./data.json');

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Promise.all([Project.deleteMany(), Service.deleteMany(), Skill.deleteMany()]);
  await Project.insertMany(data.projects);
  await Service.insertMany(data.services);
  await Skill.insertMany(data.skills);
  console.log('Seeded:', data.projects.length, 'projects,', data.services.length, 'services,', data.skills.length, 'skills');
  await mongoose.disconnect();
})().catch((e) => { console.error(e.message); process.exit(1); });
