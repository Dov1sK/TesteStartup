import * as service from '../services/equipamentos.service.js';

export const create = async (req, res, next) => {
  try {
    const data = await service.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    next(error);
  }
};

export const getAll = async (req, res) => {
  try {
    const data = await service.getAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getByFilter = async (req, res) => {
  try {
    const { tipo, status } = req.query;
    const data = await service.getByFilter(tipo, status);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const update = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await service.update(id, req.body);

    if (!data) {
      return res.status(404).json({ error: 'Equipamento não encontrado' });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const remove = async (req, res) => {
  try {
    const { id } = req.params;

    await service.remove(id);

    res.sendStatus(204);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};