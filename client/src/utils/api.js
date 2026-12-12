// Adds the saved login token to a request, so the backend knows who is asking.
export function authHeaders() {
  return { Authorization: `Bearer ${localStorage.getItem('token')}` };
}