import axios from "axios";

const API_URL = "http://localhost:8080/api/tasks";

export const getTasks = () => axios.get(API_URL);
export const getTasksByList = (listId) => axios.get(`${API_URL}/list/${listId}`);
export const createTask = (task) => axios.post(API_URL, task);

// TODO: Create deleteTask and updateTask for our api calls
// Reference the arrow function syntax above and routes in TaskController.java to see what is needed in our axios route

// Assumes TaskController has a @DeleteMapping("/{id}") mapping
export const deleteTask = (id) => axios.delete(`${API_URL}/${id}`);

// Assumes TaskController has a @PutMapping("/{id}") mapping
// and expects the updated Task object in the request body
export const updateTask = (id, task) => axios.put(`${API_URL}/${id}`, task);