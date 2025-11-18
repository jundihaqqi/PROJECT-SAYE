import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000" // <-- FIX
});

export const getUsers = () => api.get("/users");
export const getUser = (id) => api.get(`/users/${id}`);
export const createUsers = (data) => api.post("/users", data);
export const updateUsers = (id, data) => api.put(`/users/${id}`, data);
export const deleteUsers = (id) => api.delete(`/users/${id}`);

export const getPosts = () => api.get("/post");
export const getPost = (id) => api.get(`/post/${id}`);
export const createPost = (data) => api.post("/post", data);
export const updatePost = (id, data) => api.put(`/post/${id}`, data);
export const deletePost = (id) => api.delete(`/post/${id}`);

export default api;
