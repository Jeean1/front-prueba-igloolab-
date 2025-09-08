import type { Product } from "../context/ProductContext";
import { ProductAPI } from "../api/productApi";

export const productService = {
  async getProducts() {
    return await ProductAPI.fetchAll();
  },

  async addProduct(product: Product) {
    if (product.price < 0) throw new Error("El precio no puede ser negativo");

    try {
      return await ProductAPI.create(product);
    } catch (error: any) {
      console.error(
        "Error al crear el producto:",
        error.response.data.error.original.detail || error
      );
      alert(
        "Error al crear el producto: " +
          error.response.data.error.original.detail || error
      );
      throw error;
    }
  },

  async deleteProduct(id: number) {
    return await ProductAPI.delete(id);
  },
};
