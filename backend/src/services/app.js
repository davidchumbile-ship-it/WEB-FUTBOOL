const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/auth', require('./auth.routes'));
app.use('/api/teams', require('./teams.routes'));
app.use('/api/matches', require('./matches.routes'));
app.use('/api/rooms', require('./rooms.routes'));
app.use('/api/predictions', require('./predictions.routes'));

app.get('/', (req, res) => res.json({ message: 'API Mundial Prediction lista' }));

module.exports = app;