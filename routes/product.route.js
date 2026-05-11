const express = require('express');
const router = express.Router();
const userController = require('../controllers/product.controller');
const hashkey = require('../middleware/hashkey');

router.use(hashkey);

router.get('/:id/categories', userController.getCategories);
router.get('/:id/brands', userController.getBrands);
router.get('/:id/units', userController.getUnits);
router.get('/:id', userController.getProducts);

module.exports = router;