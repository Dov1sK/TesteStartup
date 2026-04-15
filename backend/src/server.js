import express from 'express';
import cors from 'cors';
import equipamentosRoutes from './routes/equipamentos.routes.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { pool } from './config/db.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(errorHandler);
app.use('/equipamentos', equipamentosRoutes);

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});

pool.query('SELECT NOW()')
  .then(res => console.log('Banco conectado:', res.rows))
  .catch(err => console.error('Erro no banco:', err));

