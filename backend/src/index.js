// backend/src/index.js
import dotenv from 'dotenv';
import express from 'express';
import reviewsRouter from './routes/reviews.js';
import ordersRouter from './routes/orders.js';
import cartRouter from './routes/cart.js';
import invoicesRouter from './routes/invoices.js';
import { getDb } from './utils/mongo.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());

// Montar routers de API
app.use('/api', reviewsRouter);
app.use('/api', ordersRouter);
app.use('/api', cartRouter);
app.use('/api', invoicesRouter);

// Ruta para obtener todos los productos
app.get('/api/products', async (req, res) => {
  try {
    const db = getDb();
    const products = await db.collection('products').find().toArray();
    res.json(products);
  } catch (err) {
    console.error('Error fetching products:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Iniciar servidor
app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});
