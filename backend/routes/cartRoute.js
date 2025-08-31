const express = require('express');
const { auth } = require('../middlewares/auth');
const { addToCart, getCart, clearCart, deleteCartItem, updateCartItemQty } = require('../controllers/cartController');
const router = express.Router();

router.post('/add-to-cart', auth, addToCart);
router.get('/get-cart', auth, getCart);
router.put('/update/:id', auth, updateCartItemQty);
router.delete('/delete/:id', auth, deleteCartItem);
router.delete('/delete-cart', auth, clearCart);


module.exports = router;