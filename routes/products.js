const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Category = require('../models/Category');

router.get('/', async (req, res) => {
  try {
    // Fetch all products as plain JS objects
    const products = await Product.find().populate('category').lean();

    // Render shop.hbs and pass the products
    res.render('shop', { products });
  } catch (error) {
    res.status(500).send('Error fetching products: ' + error.message);
  }
});

module.exports = router;
