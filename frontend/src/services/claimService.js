import axios from "axios";

const API_BASE_URL = `${process.env.REACT_APP_API_BASE_URL}/api/claims`;

const token = localStorage.getItem("token");

const config = {
  headers: {
    Authorization: `Bearer ${token}`
  }
};


export const getClaims = async (page, pageSize, status) => {
  try {
      const response = await axios.get(
        `${API_BASE_URL}?page=${page}&pageSize=${pageSize}&status=${status}`,
        config
      );
      return response.data;
  } catch (error) {
    throw new Error("Failed to fetch claims");
  }
};

export const createClaim = async (claim) => {
  try {
     const response = await axios.post(API_BASE_URL, claim, config);
     return response.data;
  } catch (error) {
    throw new Error("Failed to create claim");
  }
 
};