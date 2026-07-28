import axios from "axios";


const serviceRequest = axios.create({
  baseURL: "https://chat-bot-backend-9m8n.onrender.com/",
});

serviceRequest.interceptors.request.use(
  (body) => {
    // body.headers["Authorization"] = "Bearer " + getProcessedToken();
    // body.headers["userID"] = getProcessedToken();
    return body;
  },
  (error) => {
    console.error(error);
    Promise.reject(error);
  },
);

export { serviceRequest };
