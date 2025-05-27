import express from 'express';
import { getDb } from '../utils/mongo.js';

const router = express.Router();

router.get('/invoices', async (req, res) => {
  const db = getDb();
  try {
    const docs = await db
      .collection('invoices_catalog')
      .find()
      .sort({ _id: 1 })
      .toArray();
    res.json(docs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch invoices' });
  }
});

// GET /api/invoices/:id
// Devuelve todos los documentos cuyo _id comienza por :id
router.get('/invoices/:id', async (req, res) => {
  const db = getDb();
  const { id } = req.params;
  try {
    const docs = await db
      .collection('invoices_catalog')
      .find({ _id: { $regex: `^${id}` } })
      .sort({ _id: 1 })
      .toArray();
    res.json(docs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch invoices' });
  }
});

export default router;
