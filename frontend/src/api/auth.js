import axios from "axios";

const API_URL = "http://localhost:8080/api/users";

// TODO: Create loginUser for our api calls
// This should be an arrow function that calls axios.post to our login route
export const loginUser = async (email, pass) => {
  // The backend login endpoint is POST /api/users/login
  const response = await axios.post(`${API_URL}/login`, {
    email: email,
    pass: pass,
  });

  // axios automatically parses the JSON response into response.data
  return response.data;
};