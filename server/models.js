const { Schema, model } = require('mongoose');

const Project = model('Project', new Schema({
  title: { type: String, required: true },
  description: String,
  tags: [String],
  image: String,
  liveUrl: String,
  githubUrl: String,
  order: { type: Number, default: 0 }
}));

const Service = model('Service', new Schema({
  title: { type: String, required: true },
  badge: String,
  price: String,
  description: String,
  order: { type: Number, default: 0 }
}));

const Skill = model('Skill', new Schema({
  kind: { type: String, enum: ['card', 'stack'], default: 'card' },
  title: { type: String, required: true },
  subtitle: String,
  level: String,
  order: { type: Number, default: 0 }
}));

const Message = model('Message', new Schema({
  name: { type: String, required: true, maxlength: 100 },
  email: { type: String, required: true, maxlength: 200 },
  message: { type: String, required: true, maxlength: 3000 }
}, { timestamps: true }));

module.exports = { Project, Service, Skill, Message };
