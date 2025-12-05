// productApi.js
import api from "./api";

/**
 * Fetch products for a store. store defaults to "DAD"
 * Returns array of products.
 */
export async function fetchProducts(store = "DAD") {
  const res = await api.get(`/products?store=${encodeURIComponent(store)}`);
  // backend may return { products: [...] } or plain array: adapt
  return res.data.products ?? res.data;
}

export async function fetchProductById(id) {
  const res = await api.get(`/products/${id}`);
  return res.data.product ?? res.data;
}
