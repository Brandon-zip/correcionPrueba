import express from 'express';
import cors from 'cors';
import pedidosRoute from './routes/pedido.routes.js';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use('/pedidos', pedidosRoute);

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});