import axios from 'axios';

const API = axios.create({ 
  baseURL: 'http://localhost:5000/api' // <- Is url par '/api' dhyan se check karo
});

export default API;