import express from 'express';
import * as controller from '../controllers/equipamentos.controller.js';

const router = express.Router();

router.post('/', controller.create);
router.get('/', controller.getAll);

export default router;

router.get('/filtro', controller.getByFilter);

router.put('/:id', controller.update);

router.delete('/:id', controller.remove);

import { validate } from '../middlewares/validate.js';
import { equipamentoSchema } from '../validators/equipamento.validator.js';

router.post('/', validate(equipamentoSchema), controller.create);
router.put('/:id', validate(equipamentoSchema), controller.update);