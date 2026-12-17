import React from 'react';

export default function FilterBar({ filters, stores, onFilterChange, onReset }) {
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    onFilterChange(name, type === 'checkbox' ? (checked ? '1' : '') : value);
  };

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '12px',
        alignItems: 'center',
        padding: '12px',
        border: '1px solid #ddd',
        borderRadius: '8px',
        marginBottom: '20px',
      }}
    >
      {/* Filtro por Loja */}
      <select name="storeID" value={filters.storeID} onChange={handleChange} style={{ padding: '8px' }}>
        <option value="">Todas as lojas</option>
        {stores.map((store) => (
          <option key={store.storeID} value={store.storeID}>
            {store.storeName}
          </option>
        ))}
      </select>

      {/* Filtro por Preço Máximo */}
      <select name="upperPrice" value={filters.upperPrice} onChange={handleChange} style={{ padding: '8px' }}>
        <option value="">Qualquer preço</option>
        <option value="5">Até $5</option>
        <option value="15">Até $15</option>
        <option value="30">Até $30</option>
        <option value="50">Até $50</option>
      </select>

      {/* Ordenação */}
      <select name="sortBy" value={filters.sortBy} onChange={handleChange} style={{ padding: '8px' }}>
        <option value="Deal Rating">Melhor Avaliação (Deal Rating)</option>
        <option value="Price">Menor Preço</option>
        <option value="Savings">Maior Desconto (%)</option>
        <option value="Metacritic">Nota Metacritic</option>
        <option value="Title">Ordem Alfabética</option>
      </select>

      {/* Apenas Jogos AAA */}
      <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
        <input
          type="checkbox"
          name="AAA"
          checked={filters.AAA === '1'}
          onChange={handleChange}
        />
        Apenas jogos AAA
      </label>

      <button type="button" onClick={onReset} style={{ padding: '8px 12px', marginLeft: 'auto' }}>
        Limpar Filtros
      </button>
    </div>
  );
}