const router = require('express').Router();
const teamsController = require('./teams.controller');
const authMiddleware = require('./auth.middleware');
const adminMiddleware = require('./admin.middleware');

router.get('/', authMiddleware, teamsController.getAll);
router.post('/', authMiddleware, adminMiddleware, teamsController.create);

module.exports = router;