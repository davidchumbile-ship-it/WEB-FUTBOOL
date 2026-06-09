const router = require('express').Router();
const roomsController = require('./rooms.controller');
const authMiddleware = require('./auth.middleware');

router.post('/', authMiddleware, roomsController.create);
router.get('/', authMiddleware, roomsController.getPublic);
router.get('/my', authMiddleware, roomsController.getMy);
router.get('/:id', authMiddleware, roomsController.getById);
router.post('/join', authMiddleware, roomsController.join);

module.exports = router;