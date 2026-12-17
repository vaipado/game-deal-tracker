import { useState, useEffect } from 'react';
import api from '../services/api';

export function useStores() {
  const [stores, setStores] = useState([]);
  const [storesMap, setStoresMap] = useState({});

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const response = await api.get('/stores');
        // Mantém apenas lojas ativas (isActive === 1) para o filtro
        const activeStores = response.data.filter((store) => store.isActive === 1);
        
        const map = {};
        response.data.forEach((store) => {
          map[store.storeID] = store;
        });

        setStores(activeStores);
        setStoresMap(map);
      } catch (err) {
        console.error('Erro ao carregar lojas:', err);
      }
    }; 

    fetchStores();
  }, []);

  return { stores, storesMap };
}