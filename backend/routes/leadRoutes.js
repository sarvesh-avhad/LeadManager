const express = require('express');
const router = express.Router();
const leadController = require('../controllers/leadController');
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');

router.use(verifyToken);

router.post('/', isAdmin, leadController.createLead);
router.get('/', leadController.getLeads);
router.put('/:id', leadController.updateLead);
router.delete('/:id', leadController.deleteLead);

module.exports = router;
