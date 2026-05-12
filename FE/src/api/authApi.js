import axiosInstance from './axiosInstance';

export const register = async (userData) => {
  const response = await axiosInstance.post('/auth/register', userData);
  return response.data;
};

export const verifyOtp = async (otpData) => {
  const response = await axiosInstance.post('/auth/verify-otp', otpData);
  return response.data;
};
