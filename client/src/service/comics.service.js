import api from "./api";

const ENDPOINT = "/comics";

const getAllComics = async () => await api.get(ENDPOINT);

const getComicById = async (id) => api.get(`${ENDPOINT}/${id}`);

const updateComicById = async (id, data) => api.put(`${ENDPOINT}/${id}`, data);

const insertComic = async (data) => api.post(ENDPOINT, data);

const deleteComic = async (id) => api.delete(`${ENDPOINT}/${id}`);

const ComicsService = {
  getAllComics,
  getComicById,
  updateComicById,
  insertComic,
  deleteComic,
};

export default ComicsService;