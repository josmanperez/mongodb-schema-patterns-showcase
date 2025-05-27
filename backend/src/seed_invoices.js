// backend/src/seed_invoices.js
import dotenv from 'dotenv';
import { getDb, client } from './utils/mongo.js';
dotenv.config();

async function seedInvoices() {
  const db = getDb();
  const col = db.collection('invoices_catalog');

  // 1) Limpiar la colección
  await col.deleteMany({});

  // 2) Define 5 facturas con sus líneas
  const fixtures = [
    {
      customerId: 'u1',
      customer:   { name: 'Acme Corporation', email: 'contact@acme.com' },
      invoiceId:  'u1-I34562',
      date:       '2025-05-12',
      lineItems: [
        { description: 'T-Shirt Classic', quantity: 2, unitPrice: 19.99 },
        { description: 'Coffee Mug',        quantity: 5, unitPrice: 9.99  }
      ]
    },
    {
      customerId: 'u2',
      customer:   { name: 'Globex Inc.',       email: 'sales@globex.com' },
      invoiceId:  'u2-I65432',
      date:       '2025-06-01',
      lineItems: [
        { description: 'Wireless Mouse',quantity: 1, unitPrice: 29.99 },
        { description: 'Keyboard',       quantity: 1, unitPrice: 49.99 }
      ]
    },
    {
      customerId: 'u5',
      customer:   { name: 'Initech LLC',       email: 'billing@initech.com' },
      invoiceId:  'u5-I98765',
      date:       '2025-06-15',
      lineItems: [
        { description: 'HD Monitor',    quantity: 2, unitPrice: 199.99 },
        { description: 'USB-C Cable',   quantity: 3, unitPrice: 9.99   }
      ]
    },
    {
      customerId: 'u3',
      customer:   { name: 'Umbrella Co.',      email: 'umbrella@corp.com' },
      invoiceId:  'u3-I12345',
      date:       '2025-07-03',
      lineItems: [
        { description: 'Lab Coat',       quantity: 4, unitPrice: 39.99 },
        { description: 'Safety Goggles', quantity: 4, unitPrice: 14.99 }
      ]
    },
    {
      customerId: 'u4',
      customer:   { name: 'Stark Industries', email: 'tony@stark.com' },
      invoiceId:  'u4-I54321',
      date:       '2025-07-20',
      lineItems: [
        { description: 'Arc Reactor',    quantity: 1, unitPrice: 999.99 },
        { description: 'Repulsor Beam',  quantity: 2, unitPrice: 499.99 }
      ]
    }
  ];

  // 3) Insertar fixtures
  const docs = [];
  for (const f of fixtures) {
    // cliente
    docs.push({
      _id:     f.customerId,
      docType: 'customer',
      name:    f.customer.name,
      email:   f.customer.email
    });
    // factura
    docs.push({
      _id:        f.invoiceId,
      docType:    'invoice',
      customerId: f.customerId,
      date:       new Date(f.date),
      total:      f.lineItems.reduce((sum, li) => sum + li.quantity * li.unitPrice, 0)
    });
    // líneas
    f.lineItems.forEach((li, idx) => {
      docs.push({
        _id:         `${f.invoiceId}-L${String(idx+1).padStart(4,'0')}`,
        docType:     'lineItem',
        invoiceId:   f.invoiceId,
        description: li.description,
        quantity:    li.quantity,
        unitPrice:   li.unitPrice
      });
    });
  }

  await col.insertMany(docs);
  console.log(`✅ Seeded ${docs.length} documents into invoices_catalog`);
  await client.close();
}

seedInvoices().catch(err => {
  console.error(err);
  process.exit(1);
});
