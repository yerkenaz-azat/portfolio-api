const router = require('express').Router();
const controller = require('../controllers/profileController');
const validate = require('../middleware/validateProfile');
router.param('id', require('../middleware/validateId'));

router.get('/', controller.getProfiles);
router.get('/:id', controller.getProfile);
router.post('/', validate, controller.createProfile);
router.put('/:id', validate, controller.updateProfile);
router.delete('/:id', controller.deleteProfile);

module.exports = router;
