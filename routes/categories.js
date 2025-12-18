const express = require('express');
const router = express.Router();
const Category = require('../models/Category');

// Route to insert test categories - visit /categories/seed
router.get('/seed', async (req, res) => {
  try {
    // Clear existing categories
    await Category.deleteMany({});
    
    // Sample categories
    const categories = [
      {
        name: "Motherboard",
        description: "Computer motherboards and mainboards"
      },
      {
        name: "Graphics Card",
        description: "GPU and graphics cards for gaming and rendering"
      },
      {
        name: "RAM",
        description: "Computer memory and RAM modules"
      },
    ];

    await Category.insertMany(categories);
    res.send('✓ Categories seeded successfully! <br><a href="/products/seed">Seed Products</a> | <a href="/">Go to Home</a>');
  } catch (error) {
    res.status(500).send('Error seeding categories: ' + error.message);
  }
});

module.exports = router;