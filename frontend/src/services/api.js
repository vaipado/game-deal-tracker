import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api', // Aponta para o seu backend Express
});

export default api;

// sempre que um componente precisar buscar ofertas, ele importará essa instância e utilizará dessa baseurl como base para requisições