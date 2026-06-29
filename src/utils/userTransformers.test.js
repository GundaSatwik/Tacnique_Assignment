import { describe, expect, it } from 'vitest'
import {
  splitName,
  normalizeApiUser,
  validateUserForm,
  processUsers,
  paginateUsers,
  DEFAULT_FILTERS,
  DEFAULT_SORT,
} from './userTransformers'

const sampleUsers = [
  { id: 3, firstName: 'Alice', lastName: 'Brown', email: 'alice@example.com', department: 'Engineering' },
  { id: 1, firstName: 'John', lastName: 'Doe', email: 'john@example.com', department: 'Sales' },
  { id: 2, firstName: 'Jane', lastName: 'Smith', email: 'jane@demo.com', department: 'Marketing' },
]

describe('splitName', () => {
  it('splits full name into first and last name', () => {
    expect(splitName('John Doe')).toEqual({ firstName: 'John', lastName: 'Doe' })
  })

  it('handles single-word names', () => {
    expect(splitName('Prince')).toEqual({ firstName: 'Prince', lastName: '' })
  })
})

describe('normalizeApiUser', () => {
  it('maps API user into dashboard user model', () => {
    const normalized = normalizeApiUser({ id: 5, name: 'Mary Jane', email: 'mary@demo.com' })
    expect(normalized).toMatchObject({
      id: 5,
      firstName: 'Mary',
      lastName: 'Jane',
      email: 'mary@demo.com',
    })
    expect(typeof normalized.department).toBe('string')
  })
})

describe('validateUserForm', () => {
  it('returns errors for missing required fields', () => {
    const errors = validateUserForm({
      firstName: '',
      lastName: '',
      email: '',
      department: '',
    })
    expect(errors).toMatchObject({
      firstName: 'First name is required.',
      lastName: 'Last name is required.',
      email: 'Email is required.',
      department: 'Department is required.',
    })
  })

  it('returns error for malformed email', () => {
    const errors = validateUserForm({
      firstName: 'John',
      lastName: 'Doe',
      email: 'bad-email',
      department: 'Sales',
    })
    expect(errors.email).toBe('Enter a valid email address.')
  })

  it('accepts valid form data', () => {
    const errors = validateUserForm({
      firstName: 'John',
      lastName: "O'Brien",
      email: 'john.obrien@example.com',
      department: 'Sales',
    })
    expect(errors).toEqual({})
  })
})

describe('processUsers', () => {
  it('applies search, filters, and sorting in sequence', () => {
    const result = processUsers(sampleUsers, {
      filters: { ...DEFAULT_FILTERS, department: 'Marketing' },
      searchTerm: 'jane',
      sortConfig: { key: 'lastName', direction: 'desc' },
    })
    expect(result).toHaveLength(1)
    expect(result[0].email).toBe('jane@demo.com')
  })

  it('sorts by id descending', () => {
    const result = processUsers(sampleUsers, {
      filters: DEFAULT_FILTERS,
      searchTerm: '',
      sortConfig: { ...DEFAULT_SORT, direction: 'desc' },
    })
    expect(result.map((user) => user.id)).toEqual([3, 2, 1])
  })
})

describe('paginateUsers', () => {
  it('returns only users for requested page', () => {
    const result = paginateUsers(sampleUsers, 2, 2)
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe(2)
  })
})
