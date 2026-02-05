import axios from "axios";

const BASE_URL = "https://dummyjson.com/users";

// GET ONLY FIRST 5 USERS
export const getUsers = async () => {
    const res = await axios.get(`${BASE_URL}?limit=5`);
    return res.data.users;
};

export const createUser = async (data) => {
    const res = await axios.post(`${BASE_URL}/add`, data);
    return res.data;
};

// export const updateUser = async (id, data) => {
//     const res = await axios.put(`${BASE_URL}/${id}`, data);
//     return res.data;
// };
export const updateUser = async (id, data) => {
  // DummyJSON update always gives 404. So do local update only.
  return { id, ...data };
};



export const deleteUserApi = async (id) => {
    return id;  // always succeed
};
