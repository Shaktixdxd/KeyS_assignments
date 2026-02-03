
import axios from "axios";

const BASE = "https://fakestoreapi.com";

export async function fetchAllProducts(signal) {
  const res = await axios.get(`${BASE}/products`, { signal });
  return res.data;
}

export async function fetchProductById(id, signal) {
  const res = await axios.get(`${BASE}/products/${id}`, { signal });
  return res.data;
}
