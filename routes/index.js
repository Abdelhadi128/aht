const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Category = require('../models/Category');

// Home page
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().populate('category').limit(8).sort('-createdAt');
    res.render('home', { 
      title: 'Home',
      products
    });
  } catch (error) {
    res.render('home', { title: 'Home', products: [] });
  }
});

// About page
router.get('/about', (req, res) => {
  res.render('about', { title: 'About Us' });
});

// Shop page - all products
router.get('/shop', async (req, res) => {
  try {
    const categoryId = req.query.category;
    const query = categoryId ? { category: categoryId } : {};
    
    const products = await Product.find(query).populate('category');
    const categories = await Category.find();
    
    res.render('shop', { 
      title: 'Shop',
      products,
      categories,
      selectedCategory: categoryId
    });
  } catch (error) {
    res.render('shop', { 
      title: 'Shop',
      products: [],
      categories: []
    });
  }
});

// Product detail page
router.get('/product/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('category');
    const relatedProducts = await Product.find({ 
      category: product.category._id,
      _id: { $ne: product._id }
    }).limit(4);
    
    res.render('product-detail', { 
      title: product.name,
      product,
      relatedProducts
    });
  } catch (error) {
    res.redirect('/shop');
  }
});

// Login page
router.get('/login', (req, res) => {
  if (res.locals.user) {
    return res.redirect('/');
  }
  res.render('login', { title: 'Login' });
});

// Register page
router.get('/register', (req, res) => {
  if (res.locals.user) {
    return res.redirect('/');
  }
  res.render('register', { title: 'Register' });
});

module.exports = router;