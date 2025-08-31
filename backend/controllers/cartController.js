const Cart = require("../models/cartModel");

exports.addToCart = async (req, res) => {
    const userId = req.user.id;
    const { id: productId, name, image, qty, price, totPrice } = req.body;
    try {
        let cart = await Cart.findOne({ userId });

        if (!cart) {
            cart = new Cart({ userId: userId, items: [] })
        }
        const product = cart.items.find((item) => item.productId === productId.toString());

        if (product) {
            product.qty++;
            product.totPrice = product.qty * product.price;
        } else {
            cart.items.push({ productId: productId.toString(), name, image, qty, price, totPrice })
        }


        await cart.save();
        res.status(201).json(cart);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

exports.getCart = async (req, res) => {
    const userId = req.user.id;
    try {
        const cart = await Cart.findOne({ userId });
        if (!cart) {
            return res.status(404).json({ message: "Cart not found" })
        }

        const totCartQty = cart.items.reduce((acc, cur) => acc + cur.qty, 0);
        const totCartPrice = cart.items.reduce((acc, cur) => acc + cur.totPrice, 0);

        res.status(200).json({ items: cart.items, totCartQty, totCartPrice });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }

}

exports.updateCartItemQty = async (req, res) => {
    const userId = req.user.id;
    const productId = req.params.id;
    const { type } = req.body;
    try {
        const cart = await Cart.findOne({ userId });
        if (!cart) {
            return res.status(404).json({ message: "Cart not found" })
        }
        const product = cart.items.find((item) => item.productId === productId);
        if (product) {
            if (type === "increase") {
                product.qty++;
                product.totPrice = product.qty * product.price;

            } else if (type === "decrease") {
                product.qty--;
                product.totPrice = product.qty * product.price;
                if (product.qty <= 0) {
                    cart.items = cart.items.filter((item) => item.productId !== productId)
                }
            }
        }

        await cart.save();
        res.json({ items: cart.items })

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

exports.deleteCartItem = async (req, res) => {
    const userId = req.user.id;
    const productId = req.params.id;
    try {
        const cart = await Cart.findOne({ userId });
        if (!cart) {
            return res.status(404).json({ message: "Cart not found" })
        }
        cart.items = cart.items.filter((item) => item.productId !== productId);
        await cart.save();
        res.json({ message: "Cart Item Removed!" })
    } catch (err) {
        res.status(500).json({ error: err.message });
    }

}

exports.clearCart = async (req, res) => {
    const userId = req.user.id;
    try {
        const cart = await Cart.findOne({ userId });
        if (!cart) {
            return res.status(404).json({ message: "Cart not found" })
        }
        cart.items = [];
        await cart.save();
        res.json({ message: "Cart Cleared!" })
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}