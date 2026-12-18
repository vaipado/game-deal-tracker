import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useStores } from '../hooks/useStores';
import GameCard from '../components/GameCard';
import GameCardSkeleton from '../components/GameCardSkeleton';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';

const INITIAL_FILTERS = {
  storeID: '',
  upperPrice: '',
  sortBy: 'Deal Rating',
  AAA: '',
  pageNumber: 0,
};

export default function Home() {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [searchTitle, setSearchTitle] = useState('');

  const { stores, storesMap } = useStores();

  useEffect(() => {
    if (searchTitle) return;

    const fetchDeals = async () => {
      setLoading(true);
      try {
        const cleanParams = Object.fromEntries(
          Object.entries(filters).filter(([, value]) => value !== '')
        );

        const response = await api.get('/deals', { params: cleanParams });
        setDeals(response.data);
      } catch (err) {
        console.error('Erro ao buscar ofertas:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDeals();
  }, [filters, searchTitle]);

  const handleSearch = async (title) => {
    setSearchTitle(title);
    setLoading(true);
    try {
      const response = await api.get('/games', { params: { title } });
      const formattedResults = response.data.map((game) => ({
        gameID: game.gameID,
        dealID: game.cheapestDealID,
        title: game.external,
        thumb: game.thumb,
        salePrice: game.cheapest,
        normalPrice: game.cheapest,
        savings: 0,
        storeID: null,
        metacriticScore: null,
        steamRatingText: null,
        steamRatingPercent: null,
        steamRatingCount: null,
      }));
      setDeals(formattedResults);
    } catch (err) {
      console.error('Erro ao buscar jogos:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (name, value) => {
    setSearchTitle('');
    setFilters((prev) => ({
      ...prev,
      [name]: value,
      pageNumber: 0,
    }));
  };

  const handleResetFilters = () => {
    setSearchTitle('');
    setFilters(INITIAL_FILTERS);
  };

  const handlePageChange = (newPage) => {
    setFilters((prev) => ({ ...prev, pageNumber: newPage }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section>
      <SearchBar onSearch={handleSearch} />

      <FilterBar
        filters={filters}
        stores={stores}
        onFilterChange={handleFilterChange}
        onReset={handleResetFilters}
      />

      {searchTitle && (
        <div className="search-banner">
          <span>
            Exibindo resultados para: <strong>“{searchTitle}”</strong>
          </span>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={handleResetFilters}
          >
            Voltar para ofertas em destaque
          </button>
        </div>
      )}

      {loading ? (
        <div className="deals-grid">
          {Array.from({ length: 12 }).map((_, index) => (
            <GameCardSkeleton key={index} />
          ))}
        </div>
      ) : deals.length === 0 ? (
        <div className="empty-state">
          Nenhuma oferta encontrada com esses critérios.
        </div>
      ) : (
        <>
          <div className="deals-grid">
            {deals.map((deal) => (
              <GameCard
                key={deal.dealID || deal.gameID}
                deal={deal}
                store={deal.storeID ? storesMap[deal.storeID] : null}
              />
            ))}
          </div>

          {!searchTitle && (
            <div className="pagination">
              <button
                type="button"
                className="btn btn--secondary"
                disabled={filters.pageNumber === 0}
                onClick={() => handlePageChange(filters.pageNumber - 1)}
              >
                ← Página Anterior
              </button>
              <span className="pagination__label">
                Página {filters.pageNumber + 1}
              </span>
              <button
                type="button"
                className="btn btn--secondary"
                disabled={deals.length < 60}
                onClick={() => handlePageChange(filters.pageNumber + 1)}
              >
                Próxima Página →
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}