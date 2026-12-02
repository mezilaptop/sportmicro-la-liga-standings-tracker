import axios from 'axios';

const BASE_URL = 'https://football.sportmicro.com';

const sportmicroClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Authorization': `Bearer ${process.env.SPORTMICRO_API_KEY}`
  }
});

export default sportmicroClient;