# Demo Flow

For each pattern, follow these steps:

1. **Checkout the branch**  

   ```bash
   git checkout feature/<pattern>
   ```

2. **Rebuild backend & frontend images**  

   ```bash
   docker-compose build backend frontend
   ```

3. **Start the stack**  

   ```bash
   docker-compose up -d
   ```

4. **Seed (or migrate) the database**  

   - **Attribute Pattern**, **Computed Pattern**, **Extended Reference Pattern**:  

     ```bash
     ./seed.sh
     ```  

   - **Schema Versioning Pattern**:  

     ```bash
     ./seed.sh
     ./migrate.sh
     ```  

   - **Single Collection Pattern (Cart)**:  

     ```bash
     ./seed-cart.sh
     ```

5. **Open the UI**  

   - Products demo: [http://localhost:3000/](http://localhost:3000/)  
   - Cart demo:     [http://localhost:3000/cart](http://localhost:3000/cart)