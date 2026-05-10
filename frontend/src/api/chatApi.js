const API_BASE_URL = '/api';

export const chatApi = {
  async sendMessage(message, history = [], model = "llama3") {
    // Return raw response — caller handles ok check and streaming
    const response = await fetch(`${API_BASE_URL}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        history,
        model,
      }),
    });
    return response;
  },

  async checkHealth() {
    const response = await fetch(`${API_BASE_URL}/health`);
    return await response.json();
  }
};
