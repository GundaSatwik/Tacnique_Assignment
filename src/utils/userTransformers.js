import { DEPARTMENTS } from '../constants/departments'

export const DEFAULT_FILTERS = {
  firstName: '',
  lastName: '',
  email: '',
  department: '',
}

export const DEFAULT_SORT = {
  key: 'id',
  direction: 'asc',
}

// JSONPlaceholder has no department field; assign one deterministically so values stay stable.
function getDepartmentForUser(userId) {
  return DEPARTMENTS[(userId - 1) % DEPARTMENTS.length]
}

export function splitName(fullName = '') {
  const parts = fullName.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) {
    return { firstName: '', lastName: '' }
  }
  if (parts.length === 1) {
    return { firstName: parts[0], lastName: '' }
  }
  return {
    firstName: parts[0],
    lastName: parts.slice(1).join(' '),
  }
}

export function normalizeApiUser(apiUser) {
  const { firstName, lastName } = splitName(apiUser.name)
  return {
    id: apiUser.id,
    firstName,
    lastName,
    email: apiUser.email ?? '',
    department: getDepartmentForUser(apiUser.id),
  }
}

export function normalizeFormUser(formData, existingId = null) {
  return {
    id: existingId ?? Date.now(),
    firstName: formData.firstName.trim(),
    lastName: formData.lastName.trim(),
    email: formData.email.trim().toLowerCase(),
    department: formData.department.trim(),
  }
}

export function validateUserForm(formData) {
  const errors = {}
  const firstName = formData.firstName.trim()
  const lastName = formData.lastName.trim()
  const email = formData.email.trim()
  const department = formData.department.trim()
  const nameRegex = /^[a-zA-Z][a-zA-Z\s'-]*$/
  const emailRegex =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/

  if (!firstName) {
    errors.firstName = 'First name is required.'
  } else if (firstName.length < 2) {
    errors.firstName = 'First name must be at least 2 characters.'
  } else if (!nameRegex.test(firstName)) {
    errors.firstName = 'First name can only contain letters, spaces, hyphens, and apostrophes.'
  }
  if (!lastName) {
    errors.lastName = 'Last name is required.'
  } else if (lastName.length < 2) {
    errors.lastName = 'Last name must be at least 2 characters.'
  } else if (!nameRegex.test(lastName)) {
    errors.lastName = 'Last name can only contain letters, spaces, hyphens, and apostrophes.'
  }
  if (!email) {
    errors.email = 'Email is required.'
  } else if (email.length > 254) {
    errors.email = 'Email must be 254 characters or fewer.'
  } else if (!emailRegex.test(email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (!department) {
    errors.department = 'Department is required.'
  }

  return errors
}

function matchesFilter(value, filterValue) {
  return value.toLowerCase().includes(filterValue.toLowerCase().trim())
}

function applySearch(users, searchTerm) {
  const term = searchTerm.trim().toLowerCase()
  if (!term) {
    return users
  }

  return users.filter((user) =>
    [user.firstName, user.lastName, user.email, user.department]
      .join(' ')
      .toLowerCase()
      .includes(term),
  )
}

function applyFilters(users, filters) {
  return users.filter((user) => {
    return (
      matchesFilter(user.firstName, filters.firstName) &&
      matchesFilter(user.lastName, filters.lastName) &&
      matchesFilter(user.email, filters.email) &&
      (filters.department
        ? user.department.toLowerCase() === filters.department.toLowerCase()
        : true)
    )
  })
}

function sortUsers(users, sortConfig) {
  const { key, direction } = sortConfig
  const multiplier = direction === 'asc' ? 1 : -1

  return [...users].sort((a, b) => {
    if (key === 'id') {
      return (a.id - b.id) * multiplier
    }
    const aValue = String(a[key] ?? '').toLowerCase()
    const bValue = String(b[key] ?? '').toLowerCase()
    if (aValue < bValue) return -1 * multiplier
    if (aValue > bValue) return 1 * multiplier
    return 0
  })
}

// Pipeline: search first, then column filters, then sort (all client-side).
export function processUsers(users, { filters, searchTerm, sortConfig }) {
  const searchedUsers = applySearch(users, searchTerm)
  const filteredUsers = applyFilters(searchedUsers, filters)
  return sortUsers(filteredUsers, sortConfig)
}

export function paginateUsers(users, page, pageSize) {
  const start = (page - 1) * pageSize
  return users.slice(start, start + pageSize)
}
