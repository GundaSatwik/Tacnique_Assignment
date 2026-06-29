// JSONPlaceholder is a mock API: POST/PUT/DELETE simulate success but do not persist data.
const BASE_URL = 'https://jsonplaceholder.typicode.com/users'

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  })

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  if (response.status === 204) {
    return null
  }

  return response.json()
}

export async function fetchUsers() {
  return request(BASE_URL)
}

export async function fetchUserById(userId) {
  return request(`${BASE_URL}/${userId}`)
}

export async function createUser(payload) {
  return request(BASE_URL, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function updateUser(userId, payload) {
  return request(`${BASE_URL}/${userId}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export async function deleteUser(userId) {
  return request(`${BASE_URL}/${userId}`, {
    method: 'DELETE',
  })
}
