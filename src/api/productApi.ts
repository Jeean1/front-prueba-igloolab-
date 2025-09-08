import axios from "axios";
const API_URL = "http://localhost:4000/products";

export const ProductAPI = {
  async fetchAll() {
    const res = await axios.get(API_URL);
    return res.data;
  },

  async create(product: object) {
    const res = await axios.post(API_URL, product);
    return res.data;
  },

  async delete(id: number) {
    const res = await axios.delete(`${API_URL}/${id}`);
    return res.data;
  },
};
