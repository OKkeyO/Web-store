import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

import authRoutes from "./routes/auth.routes";
import productRoutes from './routes/product.routes';
import cartRoutes from './routes/cart.routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
    res.json({status: 'OK', timestamp: new Date().toISOString()});
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})

app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);