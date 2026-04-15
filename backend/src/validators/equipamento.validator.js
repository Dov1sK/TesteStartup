import { z } from 'zod';

export const equipamentoSchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório'),
  tipo: z.string().min(1, 'Tipo é obrigatório'),
  data_aquisicao: z.string().optional(),
  status: z.enum(['Ativo', 'Manutenção'])
});