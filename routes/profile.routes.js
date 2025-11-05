const router = require('express').Router();
const c = require('../controllers/profile.controller.js');

router.get('/', c.list);
router.get('/:userId', c.getByUser);
router.put('/:userId', c.createOrReplace);
router.patch('/:userId', c.patch);

module.exports = router;
