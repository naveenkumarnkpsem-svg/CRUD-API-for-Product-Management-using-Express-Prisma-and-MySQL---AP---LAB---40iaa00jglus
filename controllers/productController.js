const { prisma } = require('../db/config');

// Create a new product
const createProduct = async (req, res) => {
  try {
    const { name, stock, price } = req.body;
    
    // Validate required fields
    if (!name || stock === undefined || price === undefined) {
      return res.status(400).json({ error: "All fields required" });
    }
    
    const product = await prisma.product.create({
      data: {
        name,
        stock: parseInt(stock),
        price: parseFloat(price)
      }
    });
    
    res.status(201).json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Get all products
const getAllProducts = async (req, res) => {
  try {
    const products = await prisma.product.findMany();
    res.status(200).json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Get product by ID
const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await prisma.product.findUnique({
      where: { id: parseInt(id) }
    });
    
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    
    res.status(200).json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Update product (full update)
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, stock, price } = req.body;
    
    // Check if product exists
    const existingProduct = await prisma.product.findUnique({
      where: { id: parseInt(id) }
    });
    
    if (!existingProduct) {
      return res.status(404).json({ error: "Product not found" });
    }
    
    const updatedProduct = await prisma.product.update({
      where: { id: parseInt(id) },
      data: {
        name,
        stock: parseInt(stock),
        price: parseFloat(price)
      }
    });
    
    res.status(200).json(updatedProduct);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Partially update product
const patchProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    // Check if product exists
    const existingProduct = await prisma.product.findUnique({
      where: { id: parseInt(id) }
    });
    
    if (!existingProduct) {
      return res.status(404).json({ error: "Product not found" });
    }
    
    // Prepare update data
    const updateData = {};
    if (updates.name !== undefined) updateData.name = updates.name;
    if (updates.stock !== undefined) updateData.stock = parseInt(updates.stock);
    if (updates.price !== undefined) updateData.price = parseFloat(updates.price);
    
    const updatedProduct = await prisma.product.update({
      where: { id: parseInt(id) },
      data: updateData
    });
    
    res.status(200).json(updatedProduct);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Delete product
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if product exists
    const existingProduct = await prisma.product.findUnique({
      where: { id: parseInt(id) }
    });
    
    if (!existingProduct) {
      return res.status(404).json({ error: "Product not found" });
    }
    
    await prisma.product.delete({
      where: { id: parseInt(id) }
    });
    
    res.status(200).json({ message: "Product is deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  patchProduct,
  deleteProduct
};
