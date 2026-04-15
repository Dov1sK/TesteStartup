import { useState, useEffect } from 'react';
import { api } from '../services/api';

function Form({ onCreate, editing, setEditing }) {
  const initialState = {
    nome: '',
    tipo: '',
    data_aquisicao: '',
    status: 'Ativo'
  };

  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (!editing) return;

    setForm(prev => {
      if (prev.id === editing.id) return prev;

      return {
        ...editing,
        data_aquisicao: editing.data_aquisicao?.split('T')[0] || ''
      };
    });
  }, [editing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  // 🛑 VALIDAÇÃO AQUI
  if (!form.nome || !form.tipo || !form.data_aquisicao) {
    alert('Preencha todos os campos obrigatórios');
    return;
  }

  try {
    if (editing) {
      await api.put(`/equipamentos/${editing.id}`, form);
      setEditing(null);
    } else {
      await api.post('/equipamentos', form);
    }

    setForm(initialState);
    onCreate();
  } catch (err) {
    console.error(err);
  }
};

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="nome"
        placeholder="Nome"
        value={form.nome}
        onChange={handleChange}
      />

      <input
        name="tipo"
        placeholder="Tipo"
        value={form.tipo}
        onChange={handleChange}
      />

      <input
        name="data_aquisicao"
        type="date"
        value={form.data_aquisicao}
        onChange={handleChange}
      />

      <select
        name="status"
        value={form.status}
        onChange={handleChange}
      >
        <option value="Ativo">Ativo</option>
        <option value="Manutenção">Manutenção</option>
      </select>

      <button type="submit">
        {editing ? 'Atualizar' : 'Cadastrar'}
      </button>

      {editing && (
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setForm(initialState);
          }}
        >
          Cancelar
        </button>
      )}
    </form>
  );
}

export default Form;