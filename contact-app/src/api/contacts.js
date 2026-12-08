import axios from "axios";

// Create custom Axios instance
export default axios.create({
    // Set the base URL for all API requests
    baseURL:"http://localhost:3006/",
});
