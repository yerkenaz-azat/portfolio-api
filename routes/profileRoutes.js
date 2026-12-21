const router = require('express').Router();
const controller = require('../controllers/profileController');

router.get('/', controller.getProfiles);
router.get('/:id', controller.getProfile);
router.post('/', controller.createProfile);
router.put('/:id', controller.updateProfile);
router.delete('/:id', controller.deleteProfile);

module.exports = router;
