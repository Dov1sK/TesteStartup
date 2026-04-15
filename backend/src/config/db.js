import pkg from 'pg';
const { Pool } = pkg;

export const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'ativos_ti',
  password: '123456', // SUA SENHA DO POSTGRES
  port: 5432,
});