const router = require('express').Router();
const matchesController = require('./matches.controller');
const authMiddleware = require('./auth.middleware');
const adminMiddleware = require('./admin.middleware');

router.get('/', authMiddleware, matchesController.getAll);
router.post('/', authMiddleware, adminMiddleware, matchesController.create);
router.put('/:id/result', authMiddleware, adminMiddleware, matchesController.setResult);

module.exports = router;