import { serviceRequest } from "./request";

/**
 * Send a chat message to the backend.
 * POST /api/chat  →  { "message": "..." }  ←  { "response": "..." }
 * @param {string} message
 */
export const sendChatMessage = (message) => {
  return serviceRequest({
    url: "api/chat",
    method: "POST",
    data: { message },
  });
};

/**
 * Fetch 3 random suggestions from the backend.
 * GET /suggestions  ←  string[]
 */
export const getSuggestions = () => {
  return serviceRequest({
    url: "api/suggestions",
    method: "GET",
  });
};

/**
 * Clear / reset the conversation session on the backend.
 * POST /api/clear
 */
export const clearChatSession = () => {
  return serviceRequest({
    url: "api/clear",
    method: "POST",
  });
};
