const express = require('express');
const router = express.Router();
const authMiddleware = require('../authMiddleware');
const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  patchProduct,
  deleteProduct
} = require('../controllers/productController');

// Apply authentication middleware to all routes
router.use(authMiddleware);

// Create a new product
router.post('/create', createProduct);

// Get all products
router.get('/get', getAllProducts);

// Get product by ID
router.get('/getById/:id', getProductById);

// Update product (full update)
router.put('/put/:id', updateProduct);

// Partially update product
router.patch('/patch/:id', patchProduct);

// Delete product
router.delete('/delete/:id', deleteProduct);

module.exports = router;
