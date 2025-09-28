const API_URL = 'https://your-backend-url/api';

export async function addBusStops(stops) {
  return fetch(`${API_URL}/bus/update-stops`, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({ stops }),
  }).then(res=>res.json());
}

export async function createBusWithQR(data) {
  return fetch(`${API_URL}/bus/createWithQR`, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify(data),
  }).then(res=>res.json());
}

export async function fetchBusDetails(busId) {
  return fetch(`${API_URL}/bus/details/${busId}`).then(res=>res.json());
}
