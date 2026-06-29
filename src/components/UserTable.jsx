const SORTABLE_COLUMNS = [
  { key: 'id', label: 'ID' },
  { key: 'firstName', label: 'First Name' },
  { key: 'lastName', label: 'Last Name' },
  { key: 'email', label: 'Email' },
  { key: 'department', label: 'Department' },
]

function UserTable({ users, sortConfig, onSort, onEdit, onDelete }) {
  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            {SORTABLE_COLUMNS.map((column) => (
              <th key={column.key}>
                <button
                  type="button"
                  className="sort-button"
                  onClick={() => onSort(column.key)}
                >
                  {column.label}
                  {sortConfig.key === column.key
                    ? sortConfig.direction === 'asc'
                      ? ' ↑'
                      : ' ↓'
                    : ''}
                </button>
              </th>
            ))}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan={6} className="empty-state">
                No users match your current search/filter criteria.
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.firstName}</td>
                <td>{user.lastName}</td>
                <td>{user.email}</td>
                <td>{user.department}</td>
                <td className="actions-cell">
                  <button type="button" className="link-button" onClick={() => onEdit(user)}>
                    Edit
                  </button>
                  <button type="button" className="link-button danger" onClick={() => onDelete(user)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default UserTable
