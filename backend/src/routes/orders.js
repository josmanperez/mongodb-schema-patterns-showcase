// backend/src/routes/orders.js
import express from 'express';
import { ObjectId } from 'mongodb';
import { getDb } from '../utils/mongo.js';

const router = express.Router();

// POST /api/orders
router.post('/orders', async (req, res) => {
  const { orderId, productId, quantity } = req.body;
  if (!orderId || !productId || !quantity) {
    return res
      .status(400)
      .json({ error: 'orderId, productId and quantity required' });
  }

  const db = getDb();
  // 1) Obtener snapshot del producto
  const prod = await db
    .collection('products')
    .findOne(
      { _id: new ObjectId(productId) },
      { projection: { name: 1, price: 1 } }
    );
  if (!prod) {
    return res.status(404).json({ error: 'Product not found' });
  }

  // 2) Insertar orden con snapshot embebido
  const orderDoc = {
    orderId,
    product: { id: prod._id, name: prod.name, price: prod.price },
    quantity,
    createdAt: new Date(),
  };
  const result = await db.collection('orders').insertOne(orderDoc);

  res.status(201).json({ _id: result.insertedId, ...orderDoc });
});

// **NEW**: GET /api/orders
router.get('/orders', async (req, res) => {
  const db = getDb();
  try {
    const orders = await db.collection('orders').find().toArray();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

export default router;
