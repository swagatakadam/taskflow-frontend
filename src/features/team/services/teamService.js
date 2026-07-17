import api from "../../../services/api";

export const getMembers = async () => {
  const { data } = await api.get("/team");
  return data;
};

export const getMemberById = async (id) => {
  const { data } = await api.get(`/team/${id}`);
  return data;
};

export const createMember = async (member) => {
  const { data } = await api.post("/team", member);
  return data;
};

export const updateMember = async (id, member) => {
  const { data } = await api.put(`/team/${id}`, member);
  return data;
};

export const deleteMember = async (id) => {
  const { data } = await api.delete(`/team/${id}`);
  return data;
};
