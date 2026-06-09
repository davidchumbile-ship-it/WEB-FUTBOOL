const router = require('express').Router();
const predictionsController = require('./predictions.controller');
const authMiddleware = require('./auth.middleware');

router.post('/', authMiddleware, predictionsController.create);
router.get('/my', authMiddleware, predictionsController.getMy);
router.get('/match/:matchId', authMiddleware, predictionsController.getByMatch);

module.exports = router;