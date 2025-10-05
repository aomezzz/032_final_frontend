import api from "./api";

const ENDPOINT = "/books";

const getAllBooks = async () => await api.get(ENDPOINT);


const getBookById = async (id) => api.get(`${ENDPOINT}/${id}`);

const updateBookById = async (id, data) => api.put(`${ENDPOINT}/${id}`, data);

const insertBook = async (data) => api.post(ENDPOINT, data);

const deleteBook = async (id) => api.delete(`${ENDPOINT}/${id}`);

const BooksService = {
  getAllBooks,
  getBookById, 
  updateBookById,
  insertBook,
  deleteBook,
};

export default BooksService;