import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  createUser,
  deleteUser,
  fetchUserById,
  fetchUsers,
  updateUser,
} from './userService'

const BASE_URL = 'https://jsonplaceholder.typicode.com/users'

function mockFetchResponse(body, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(body),
  }
}

describe('userService', () => {
  beforeEach(() => {
    global.fetch = vi.fn()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('fetchUsers calls GET /users', async () => {
    const users = [{ id: 1, name: 'John Doe', email: 'john@example.com' }]
    global.fetch.mockResolvedValue(mockFetchResponse(users))

    const result = await fetchUsers()

    expect(global.fetch).toHaveBeenCalledWith(
      BASE_URL,
      expect.objectContaining({
        headers: { 'Content-Type': 'application/json' },
      }),
    )
    expect(result).toEqual(users)
  })

  it('fetchUserById calls GET /users/:id', async () => {
    const user = { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
    global.fetch.mockResolvedValue(mockFetchResponse(user))

    const result = await fetchUserById(2)

    expect(global.fetch).toHaveBeenCalledWith(`${BASE_URL}/2`, expect.any(Object))
    expect(result).toEqual(user)
  })

  it('createUser sends POST /users with payload', async () => {
    const payload = { name: 'New User', email: 'new@example.com' }
    global.fetch.mockResolvedValue(mockFetchResponse({ id: 11, ...payload }))

    await createUser(payload)

    expect(global.fetch).toHaveBeenCalledWith(
      BASE_URL,
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify(payload),
      }),
    )
  })

  it('updateUser sends PUT /users/:id with payload', async () => {
    const payload = { name: 'Updated User', email: 'updated@example.com' }
    global.fetch.mockResolvedValue(mockFetchResponse({ id: 3, ...payload }))

    await updateUser(3, payload)

    expect(global.fetch).toHaveBeenCalledWith(
      `${BASE_URL}/3`,
      expect.objectContaining({
        method: 'PUT',
        body: JSON.stringify(payload),
      }),
    )
  })

  it('deleteUser sends DELETE /users/:id', async () => {
    global.fetch.mockResolvedValue({ ok: true, status: 204 })

    await deleteUser(4)

    expect(global.fetch).toHaveBeenCalledWith(
      `${BASE_URL}/4`,
      expect.objectContaining({ method: 'DELETE' }),
    )
  })

  it('throws when API responds with an error status', async () => {
    global.fetch.mockResolvedValue({ ok: false, status: 500 })

    await expect(fetchUsers()).rejects.toThrow('Request failed with status 500')
  })
})
