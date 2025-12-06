import axios from 'axios';

export const callService = async (baseURL, endpoint, method, data = {}) => {
  try {
    const response = await axios({
      url: `${baseURL}${endpoint}`,
      method,
      data,
    });

    return response.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || err.message);
  }
};
