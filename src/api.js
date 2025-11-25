// api.js — CommonJS version (no ES module warning)

const API_URL = "http://localhost:3000";

// Create a reusable wrapper
async function apiRequest(path, method = "GET", body = null) {
  const options = {
    method,
    headers: { "Content-Type": "application/json" },
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  try {
    const res = await fetch(`${API_URL}${path}`, options);
    if (!res.ok) {
      throw new Error(`Server error: ${res.status}`);
    }
    return await res.json();
  } catch (err) {
    console.error("API request failed:", err);
    throw err;
  }
}

// Export functions for frontend to use
module.exports = {
  issueCertificate: (data) => apiRequest("/issue", "POST", data),
  listCertificates: () => apiRequest("/list", "GET"),
};
