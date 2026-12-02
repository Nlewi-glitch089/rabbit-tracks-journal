// Shared helpers for calling the Rabbit Tracks Journal API.
// Components call these functions instead of writing fetch() calls themselves.
// Same functions as public/js/api.js; here they're exported so components can import them.

// Sends a request to the API and returns the JSON response.
// If the API responds with an error status (400, 404, 413, 500),
// this throws an Error with the API's message and the status code.
async function apiRequest(method, url, body) {
  const options = { method, headers: {} };

  // Only requests that send data (POST, PUT) need a JSON body
  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }

  console.log(`API request: ${method} ${url}`);

  const response = await fetch(url, options);
  const data = await response.json();

  if (!response.ok) {
    console.error(`API error: ${method} ${url} returned ${response.status}:`, data.error);
    const error = new Error(data.error || "Request failed.");
    error.status = response.status;
    throw error;
  }

  return data;
}

// GET /api/entries (most recently updated first)
export function getEntries() {
  return apiRequest("GET", "/api/entries");
}

// GET /api/entries/:id
export function getEntry(id) {
  return apiRequest("GET", `/api/entries/${id}`);
}

// POST /api/entries
export function createEntry(entry) {
  return apiRequest("POST", "/api/entries", entry);
}

// PUT /api/entries/:id
export function updateEntry(id, entry) {
  return apiRequest("PUT", `/api/entries/${id}`, entry);
}

// DELETE /api/entries/:id
export function deleteEntry(id) {
  return apiRequest("DELETE", `/api/entries/${id}`);
}
