const express = require('express');
const router = express.Router();
const invoiceController = require('../controllers/invoice.controller');
const hashkey = require('../middleware/hashkey');

router.use(hashkey);

router.get('/:id', invoiceController.getInvoices);
router.get('/:id/:docNo', invoiceController.getInvoiceDetail);

module.exports = router;
