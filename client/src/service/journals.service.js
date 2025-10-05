import api from "./api.js";

const ENDPOINT = "/journals";

const getAllJournals = async () => {
  return await api.get(ENDPOINT);
};

const getJournalById = async (id) => {
  return await api.get(`${ENDPOINT}/${id}`);
};

const updateJournalById = async (id, data) => {
  return await api.put(`${ENDPOINT}/${id}`, data);
};

const createJournal = async (data) => {
  return await api.post(ENDPOINT, data);
};

const deleteJournalById = async (id) => {
  return await api.delete(`${ENDPOINT}/${id}`);
};

const JournalService = {
  createJournal,
  getAllJournals,
  getJournalById,
  updateJournalById,
  deleteJournalById,
};

export default JournalService;