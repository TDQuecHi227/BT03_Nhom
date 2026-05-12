import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'http://localhost:8081/api',
  withCredentials: true, // gửi cookie httpOnly cùng request
  headers: {
    'Content-Type': 'application/json',
  },
});

export default axiosInstance;
