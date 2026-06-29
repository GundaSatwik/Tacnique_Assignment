import './App.css'
import { useEffect, useMemo, useState } from 'react'
import Toolbar from './components/Toolbar.jsx'
import UserTable from './components/UserTable.jsx'
import PaginationControls from './components/PaginationControls.jsx'
import FilterDialog from './components/FilterDialog.jsx'
import UserFormDialog from './components/UserFormDialog.jsx'
import ConfirmDialog from './components/ConfirmDialog.jsx'
import ToastList from './components/ToastList.jsx'
import { fetchUsers, fetchUserById, createUser, updateUser, deleteUser } from './services/userService.js'
import {
  DEFAULT_FILTERS,
  DEFAULT_SORT,
  normalizeApiUser,
  processUsers,
  paginateUsers,
} from './utils/userTransformers.js'

function App() {
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [appliedFilters, setAppliedFilters] = useState(DEFAULT_FILTERS)
  const [sortConfig, setSortConfig] = useState(DEFAULT_SORT)

  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const [isFilterDialogOpen, setIsFilterDialogOpen] = useState(false)
  const [isUserFormOpen, setIsUserFormOpen] = useState(false)
  const [isLoadingUser, setIsLoadingUser] = useState(false)
  const [formMode, setFormMode] = useState('create')
  const [selectedUser, setSelectedUser] = useState(null)

  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false)
  const [userToDelete, setUserToDelete] = useState(null)
  const [isDeletingUser, setIsDeletingUser] = useState(false)
  const [toasts, setToasts] = useState([])

  const pushToast = (message, type = 'success') => {
    const id = Date.now() + Math.random()
    setToasts((current) => [...current, { id, message, type }])
  }

  const removeToast = (id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }

  useEffect(() => {
    let isCancelled = false
    async function loadUsers() {
      setIsLoading(true)
      setError('')
      try {
        const apiUsers = await fetchUsers()
        if (isCancelled) return
        const normalized = apiUsers.map(normalizeApiUser)
        setUsers(normalized)
      } catch {
        if (!isCancelled) {
          setError('Unable to load users. Please try again.')
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false)
        }
      }
    }
    loadUsers()
    return () => {
      isCancelled = true
    }
  }, [])

  const processedUsers = useMemo(() => {
    return processUsers(users, {
      filters: appliedFilters,
      searchTerm,
      sortConfig,
    })
  }, [users, appliedFilters, searchTerm, sortConfig])

  const totalPages = useMemo(
    () => Math.ceil(processedUsers.length / pageSize),
    [processedUsers.length, pageSize],
  )

  // Keep current page valid when filters/search shrink the result set.
  useEffect(() => {
    if (totalPages === 0) {
      setCurrentPage(1)
      return
    }
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [totalPages, currentPage])

  const pageUsers = useMemo(
    () => paginateUsers(processedUsers, currentPage, pageSize),
    [processedUsers, currentPage, pageSize],
  )

  const activeFilterCount = useMemo(
    () =>
      Object.entries(appliedFilters).filter(
        ([key, value]) => key !== 'department' && value.trim() !== '',
      ).length + (appliedFilters.department ? 1 : 0),
    [appliedFilters],
  )

  const handleSort = (key) => {
    setSortConfig((current) => {
      if (current.key === key) {
        return {
          key,
          direction: current.direction === 'asc' ? 'desc' : 'asc',
        }
      }
      return { key, direction: 'asc' }
    })
  }

  const handleOpenCreateForm = () => {
    setFormMode('create')
    setSelectedUser(null)
    setIsLoadingUser(false)
    setIsUserFormOpen(true)
  }

  // Assignment requires fetching current user data before editing (GET /users/:id).
  const handleOpenEditForm = async (user) => {
    setFormMode('edit')
    setSelectedUser(null)
    setIsUserFormOpen(true)
    setIsLoadingUser(true)
    setError('')

    try {
      const apiUser = await fetchUserById(user.id)
      const normalized = normalizeApiUser(apiUser)
      // API has no department; keep the value already shown in the dashboard.
      setSelectedUser({ ...normalized, department: user.department })
    } catch {
      setError('Unable to load user details. Please try again.')
      setIsUserFormOpen(false)
    } finally {
      setIsLoadingUser(false)
    }
  }

  const handleSaveUser = async (normalizedUser) => {
    setError('')
    if (formMode === 'edit') {
      try {
        await updateUser(normalizedUser.id, {
          name: `${normalizedUser.firstName} ${normalizedUser.lastName}`.trim(),
          email: normalizedUser.email,
        })
        setUsers((current) =>
          current.map((user) => (user.id === normalizedUser.id ? normalizedUser : user)),
        )
        pushToast('User updated successfully.')
      } catch (error) {
        setError('Unable to update user. Please try again.')
        throw error
      }
    } else {
      try {
        const apiResponse = await createUser({
          name: `${normalizedUser.firstName} ${normalizedUser.lastName}`.trim(),
          email: normalizedUser.email,
        })
        const newId = apiResponse.id ?? normalizedUser.id
        const userWithId = { ...normalizedUser, id: newId }
        setUsers((current) => [...current, userWithId])
        pushToast('User created successfully.')
      } catch (error) {
        setError('Unable to create user. Please try again.')
        throw error
      }
    }
  }

  const handleRequestDeleteUser = (user) => {
    setUserToDelete(user)
    setIsConfirmDialogOpen(true)
  }

  const handleConfirmDeleteUser = async () => {
    if (!userToDelete) return
    setError('')
    setIsDeletingUser(true)
    try {
      await deleteUser(userToDelete.id)
      setUsers((current) => current.filter((user) => user.id !== userToDelete.id))
      pushToast('User deleted successfully.')
    } catch {
      setError('Unable to delete user. Please try again.')
    } finally {
      setIsDeletingUser(false)
      setIsConfirmDialogOpen(false)
      setUserToDelete(null)
    }
  }

  const handleCancelDelete = () => {
    setIsConfirmDialogOpen(false)
    setUserToDelete(null)
  }

  const handleApplyFilters = () => {
    setAppliedFilters(filters)
    setCurrentPage(1)
    setIsFilterDialogOpen(false)
  }

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS)
    setAppliedFilters(DEFAULT_FILTERS)
    setCurrentPage(1)
    pushToast('Filters reset.')
  }

  const handlePageSizeChange = (newSize) => {
    setPageSize(newSize)
    setCurrentPage(1)
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  return (
    <div className="app-root">
      <header className="app-header">
        <h1>User Management Dashboard</h1>
        <p className="subtitle">
          View, create, edit, and delete users fetched from JSONPlaceholder.
        </p>
      </header>

      <main className="app-main">
        <Toolbar
          searchTerm={searchTerm}
          onSearchChange={(value) => {
            setSearchTerm(value)
            setCurrentPage(1)
          }}
          onOpenFilters={() => {
            setFilters(appliedFilters)
            setIsFilterDialogOpen(true)
          }}
          onOpenCreateForm={handleOpenCreateForm}
          activeFilterCount={activeFilterCount}
        />

        {error ? <div className="alert error">{error}</div> : null}

        {isLoading ? (
          <div className="loading-state">Loading users…</div>
        ) : (
          <>
            <UserTable
              users={pageUsers}
              sortConfig={sortConfig}
              onSort={handleSort}
              onEdit={handleOpenEditForm}
              onDelete={handleRequestDeleteUser}
            />

            <PaginationControls
              currentPage={currentPage}
              totalPages={totalPages}
              pageSize={pageSize}
              onPageSizeChange={handlePageSizeChange}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </main>

      <FilterDialog
        isOpen={isFilterDialogOpen}
        filters={filters}
        onChange={setFilters}
        onReset={handleResetFilters}
        onClose={() => setIsFilterDialogOpen(false)}
        onApply={handleApplyFilters}
      />

      <UserFormDialog
        isOpen={isUserFormOpen}
        mode={formMode}
        initialUser={selectedUser}
        isLoading={isLoadingUser}
        onClose={() => setIsUserFormOpen(false)}
        onSubmit={handleSaveUser}
      />

      <ConfirmDialog
        isOpen={isConfirmDialogOpen}
        title="Delete User"
        message={
          userToDelete
            ? `Are you sure you want to delete ${userToDelete.firstName} ${userToDelete.lastName}?`
            : ''
        }
        confirmLabel="Delete"
        onConfirm={handleConfirmDeleteUser}
        onCancel={handleCancelDelete}
        isProcessing={isDeletingUser}
      />

      <ToastList toasts={toasts} onRemove={removeToast} />
    </div>
  )
}

export default App
