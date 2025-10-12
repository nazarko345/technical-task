import axios from "axios";

axios.defaults.baseURL = "https://66b1f8e71ca8ad33d4f5f63e.mockapi.io/";

export async function getTrucks(page = 1, limit = 4, filters = {}) {
  const params = { page, limit, ...filters };
  const res = await axios.get("/campers", { params });
  return res.data.items;
}

export async function getTrucksById(id: string) {
  const res = await axios.get(`/campers/${id}`);
  return res.data;
}