import axios from "axios";

const API_URL = "http://localhost:8080/api/users";

export const deleteUser = (id) => axios.delete(`${API_URL}/${id}`);

// TODO: Create getUsers and createUser for our api calls
// Reference the arrow function syntax in deleteUser and the routes in UserController.java to see what is needed in our axios route

// Assumes UserController has a @GetMapping mapping
export const getUsers = () => axios.get(API_URL);

// Assumes UserController has a @PostMapping mapping and accepts a User object in the body
export const createUser = (user) => axios.post(API_URL, user);