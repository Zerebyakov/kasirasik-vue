import api from "./api";

export const productService = {
  async getProducts(params = {}) {
    const response = await api.get("/kasir/products/", { params });
    return response.data;
  },

  async getProduct(id) {
    const response = await api.get(`/kasir/products/${id}/`);
    return response.data;
  },

  async createProduct(payload) {
    const response = await api.post("/kasir/products/", payload);
    return response.data;
  },

  async updateProduct(id, payload) {
    const response = await api.put(`/kasir/products/${id}/`, payload);
    return response.data;
  },

  async deleteProduct(id) {
    const response = await api.delete(`/kasir/products/${id}/`);
    return response.data;
  },

  async getCategories() {
    const response = await api.get("/kasir/category/");
    return response.data;
  },
  
  async createCategories(payload) {
    const response = await api.post("/kasir/category/");
    return response.data;
  }
};
