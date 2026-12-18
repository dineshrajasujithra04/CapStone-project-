import axios from "axios";

const API_URL = "http://localhost:5000/";

//check server
    export const checkStatus = async() =>{
    const result = await axios.get(API_URL);
    return result;
};

// Add
export const addResourceToDB = (newResource) =>{
    return axios.post(API_URL + "resources", newResource);
};

// Get all
export const fetchAllResources = () =>{
    return axios.get(API_URL + "resources");
};

// Get by id
export const fetchResourceById = (id) =>{
    return axios.get(API_URL + "resources/" + id);
};

// Delete
export const deleteResourceFromDB = (id) =>{
   return  axios.delete(API_URL + "resources/" + id);
};

// Update (PATCH)
export const updateResourceInDB = (id, data) =>{
    return axios.put(API_URL + "resources/" + id, data);
};

// Filter by category
export const fetchResourcesByCategory = (category) =>{
    return axios.get(API_URL + "resources/category/" + category);
};

// Search by title
export const fetchResourcesByTitle = (title) =>{
    return axios.get(API_URL + "resources/search/" + title);
};

// Admin Login
export const LoginAdmin = (credentials) =>{
    return axios.post(API_URL + "admin/login", credentials);
};

// admin Logout
export const LogoutAdmin = () =>{
    return axios.post(API_URL + "admin/logout");
};


