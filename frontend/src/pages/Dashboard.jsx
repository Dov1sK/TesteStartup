import { useEffect, useState } from 'react';
import { api } from '../services/api';
import Form from '../components/Form';
import '../App.css';

function Dashboard() {
  const [equipamentos, setEquipamentos] = useState([]);
  const [tipo, setTipo] = useState('');
  const [status, setStatus] = useState('');
  const [editing, setEditing] = useState(null);

  const loadData = () => {
    api.get('/equipamentos')
      .then(res => setEquipamentos(res.data))
      .catch(err => console.error(err));
  };

  const handleFilter = () => {
    let query = '';

    if (tipo) query += `tipo=${tipo}`;
    if (status) query += `${query ? '&' : ''}status=${status}`;

    api.get(`/equipamentos/filtro?${query}`)
      .then(res => setEquipamentos(res.data))
      .catch(err => console.error(err));
  };

  const handleDelete = async (id) => {
    await api.delete(`/equipamentos/${id}`);
    loadData();
  };

  const handleEdit = (equipamento) => {
    setEditing(equipamento);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="container">
      <h2>Lista de Equipamentos</h2>

      {/* 🔍 FILTROS */}
      <div className="filtros">
        <input
          placeholder="Filtrar por tipo"
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">Todos</option>
          <option value="Ativo">Ativo</option>
          <option value="Manutenção">Manutenção</option>
        </select>

        <button onClick={handleFilter}>Filtrar</button>
        <button onClick={loadData}>Limpar</button>
      </div>

      {/* 📝 FORM */}
      <Form
        onCreate={loadData}
        editing={editing}
        setEditing={setEditing}
      />

      {/* 📋 LISTA */}
      <ul>
        {equipamentos.map(e => (
          <li key={e.id}>
            <span>
              <strong>{e.nome}</strong>
              <br />
              Tipo: {e.tipo} | Status: {e.status}
              <br />
              Data: {new Date(e.data_aquisicao).toLocaleDateString()}
            </span>

            <div>
              <button onClick={() => handleEdit(e)}>✏️</button>
              <button onClick={() => handleDelete(e.id)}>❌</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;