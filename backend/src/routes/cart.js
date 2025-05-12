// backend/src/routes/cart.js
import express from 'express';
import { ObjectId } from 'mongodb';
import { getDb } from '../utils/mongo.js';

const router = express.Router();

// GET /api/cart
router.get('/cart', async (req, res) => {
  const db = getDb();
  try {
    const items = await db.collection('cart_catalog').find().toArray();
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch cart items' });
  }
});

// GET /api/cart/:userId
// Returns all cart items for a given user
router.get('/cart/:userId', async (req, res) => {
  const db = getDb();
  const { userId } = req.params;
  try {
    const items = await db
      .collection('cart_catalog')
      .find({ sc_id: { $regex: `^${userId}/` } })
      .toArray();
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch cart items' });
  }
});

// POST /api/cart
// Adds a cartItem document in cart_catalog
router.post('/cart', async (req, res) => {
  const db = getDb()
  const { userId, productId, quantity } = req.body

  if (!userId || !productId || !quantity) {
    return res
      .status(400)
      .json({ error: 'userId, productId and quantity required' })
  }

  // 1) Obtener snapshot mínimo del producto
  const prod = await db
    .collection('products')
    .findOne(
      { _id: new ObjectId(productId) },
      { projection: { name: 1, price: 1 } }
    )

  if (!prod) {
    return res.status(404).json({ error: 'Product not found' })
  }

  // 2) Construir cartItem con snapshot embebido
  const cartItem = {
    docType:         'cartItem',
    sc_id:           `${userId}/${productId}`,
    userId,
    productId:       new ObjectId(productId),
    quantity,
    productSnapshot: {
      id:    productId,
      name:  prod.name,
      price: prod.price
    },
    addedAt:         new Date()
  }

  // 3) Insertar y devolver el documento creado
  const result = await db.collection('cart_catalog').insertOne(cartItem)
  res.status(201).json({ _id: result.insertedId, ...cartItem })
})

export default router;