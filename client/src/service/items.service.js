import api from "./api.js";

const ENDPOINT = "/items";

const getAllItem = async (page = 1, limit = 10) => {
  return await api.get(ENDPOINT, {
    params: {
      page,
      limit,
    },
  });
};

const ItemService = {
  getAllItem,
};

export default ItemService;