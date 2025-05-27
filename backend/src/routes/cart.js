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

  // 1) Obtener snapshot del producto
  const prod = await db
    .collection('products')
    .findOne(
      { _id: new ObjectId(productId) },
      { projection: { name: 1, price: 1 } }
    )
  if (!prod) {
    return res.status(404).json({ error: 'Product not found' })
  }

  // 2) Insertar el cartItem
  const cartItem = {
    docType:         'cartItem',
    sc_id:           `${userId}/${productId}`,
    userId,
    productId:       new ObjectId(productId),
    quantity,
    productSnapshot: { id: productId, name: prod.name, price: prod.price },
    addedAt:         new Date()
  }
  await db.collection('cart_catalog').insertOne(cartItem)

  // 3) Gestionar la factura existente
  const invoicesCol = db.collection('invoices_catalog')

  // Busca la factura para este usuario (suponemos sólo una)
  let invoice = await invoicesCol.findOne({
    docType:    'invoice',
    customerId: userId
  })

  // Si no existe, la creamos con ID fijo
  if (!invoice) {
    const newId = `${userId}-I0001`
    invoice = {
      _id:        newId,
      docType:    'invoice',
      customerId: userId,
      date:       new Date(),
      total:      0
    }
    await invoicesCol.insertOne(invoice)
  }

  const invoiceId = invoice._id

  // 4) Contar líneas para generar un nuevo lineItemId
  const lineCount = await invoicesCol.countDocuments({
    docType:   'lineItem',
    invoiceId
  })
  const lineItemId = `${invoiceId}-L${String(lineCount + 1).padStart(4, '0')}`

  // 5) Insertar el nuevo lineItem
  const lineItem = {
    _id:         lineItemId,
    docType:     'lineItem',
    invoiceId,
    description: prod.name,
    quantity,
    unitPrice:   prod.price
  }
  await invoicesCol.insertOne(lineItem)

  // 6) Actualizar el total de la factura
  const addedAmount = quantity * prod.price
  const { value: updatedInv } = await invoicesCol.findOneAndUpdate(
    { _id: invoiceId },
    { $inc: { total: addedAmount } },
    { returnDocument: 'after' }
  )

  // 7) Responder con los nuevos documentos
  res.status(201).json({
    cartItem,
    invoice:  updatedInv,
    lineItem
  })
})

export default router;