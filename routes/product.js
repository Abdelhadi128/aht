const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Category = require('../models/Category');
const multer = require('multer');

// Configure multer for memory storage
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Add a new product with image upload
router.post('/', upload.single('image'), async (req, res) => {
  const { name, description, price, stock, category } = req.body;

  if (!name || !price || !category) {
    return res.status(400).json({ message: 'Name, price, and category are required' });
  }

  try {
    const productData = {
      name,
      description,
      price,
      stock,
      category
    };

    if (req.file) {
      productData.image = req.file.buffer;
      productData.imageType = req.file.mimetype;
    }

    const product = new Product(productData);
    const newProduct = await product.save();
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Route to insert test products - visit /products/seed
router.get('/seed', async (req, res) => {
  try {
    // Clear existing products
    await Product.deleteMany({});
    
    // Get categories
    const categories = await Category.find();
    
    if (categories.length === 0) {
      return res.send('Please seed categories first by visiting /categories/seed');
    }

    // Sample products
    const products = [
      {
        name: 'Wireless Headphones',
        description: 'Premium noise-cancelling wireless headphones with 30-hour battery life',
        price: 199.99,
        stock: 50,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
        category: categories[0]._id
      },
      {
        name: 'Smart Watch',
        description: 'Fitness tracking smartwatch with heart rate monitor',
        price: 299.99,
        stock: 30,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
        category: categories[0]._id
      },
      {
        name: 'Laptop Backpack',
        description: 'Water-resistant backpack with laptop compartment',
        price: 79.99,
        stock: 100,
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        category: categories[1]._id
      },
      {
        name: 'USB-C Cable',
        description: 'Fast charging USB-C cable 6ft',
        price: 19.99,
        stock: 200,
        image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400',
        category: categories[1]._id
      },
      {
        name: 'Leather Wallet',
        description: 'Genuine leather bifold wallet',
        price: 49.99,
        stock: 75,
        image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400',
        category: categories[2]._id
      },
      {
        name: 'Sunglasses',
        description: 'UV protection polarized sunglasses',
        price: 89.99,
        stock: 60,
        image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400',
        category: categories[2]._id
      },
      {
        name: 'Running Shoes',
        description: 'Lightweight breathable running shoes',
        price: 129.99,
        stock: 40,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
        category: categories[2]._id
      },
      {
        name: 'Coffee Maker',
        description: 'Programmable coffee maker with thermal carafe',
        price: 89.99,
        stock: 25,
        image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400',
        category: categories[3]._id
      }
    ];

    await Product.insertMany(products);
    res.send('✓ Products seeded successfully! <br><a href="/">Go to Home</a> | <a href="/shop">View Shop</a>');
  } catch (error) {
    res.status(500).send('Error seeding products: ' + error.message);
  }
});

module.exports = router;