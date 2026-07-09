import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api/books";

const client = axios.create({ baseURL: API_URL, timeout: 10000 });

export const getBooks = (params) => client.get("/", { params });
export const getRecommendations = () => client.get("/recommendations");
export const createBook = (book) => client.post("/", book);
export const updateBook = (id, book) => client.put(`/${id}`, book);
export const deleteBook = (id) => client.delete(`/${id}`);
