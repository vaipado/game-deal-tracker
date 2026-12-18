import React from 'react';

export default function FilterBar({ filters, stores, onFilterChange, onReset }) {
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    onFilterChange(name, type === 'checkbox' ? (checked ? '1' : '') : value);
  };

  return (
    <div className="filter-bar">
      <select
        name="storeID"
        className="filter-bar__select"
        value={filters.storeID}
        onChange={handleChange}
      >
        <option value="">Todas as lojas</option>
        {stores.map((store) => (
          <option key={store.storeID} value={store.storeID}>
            {store.storeName}
          </option>
        ))}
      </select>

      <select
        name="upperPrice"
        className="filter-bar__select"
        value={filters.upperPrice}
        onChange={handleChange}
      >
        <option value="">Qualquer preço (US$)</option>
        <option value="5">Até US$ 5</option>
        <option value="15">Até US$ 15</option>
        <option value="30">Até US$ 30</option>
        <option value="50">Até US$ 50</option>
      </select>

      <select
        name="sortBy"
        className="filter-bar__select"
        value={filters.sortBy}
        onChange={handleChange}
      >
        <option value="Deal Rating">Melhor Avaliação (Deal Rating)</option>
        <option value="Price">Menor Preço</option>
        <option value="Savings">Maior Desconto (%)</option>
        <option value="Metacritic">Nota Metacritic</option>
        <option value="Title">Ordem Alfabética</option>
      </select>

      <label className="filter-bar__check">
        <input
          type="checkbox"
          name="AAA"
          checked={filters.AAA === '1'}
          onChange={handleChange}
        />
        Apenas jogos AAA
      </label>

      <button
        type="button"
        className="btn btn--secondary btn--sm filter-bar__reset"
        onClick={onReset}
      >
        Limpar Filtros
      </button>
    </div>
  );
}