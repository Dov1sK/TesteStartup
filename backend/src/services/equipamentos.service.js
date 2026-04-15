import * as repo from '../repositories/equipamentos.repository.js';

export const create = (data) => repo.create(data);

export const getAll = () => repo.getAll();

export const getByFilter = (tipo, status) =>
  repo.getByFilter(tipo, status);

export const update = (id, data) => repo.update(id, data);

export const remove = (id) => repo.remove(id);