import { DEPARTMENTS } from '../constants/departments'

function FilterDialog({ isOpen, filters, onChange, onReset, onClose, onApply }) {
  if (!isOpen) {
    return null
  }

  const handleChange = (field, value) => {
    onChange({
      ...filters,
      [field]: value,
    })
  }

  return (
    <div className="backdrop" onClick={onClose}>
      <div className="dialog" onClick={(event) => event.stopPropagation()}>
        <header className="dialog-header">
          <h2>Filter Users</h2>
        </header>

        <div className="dialog-body">
          <div className="form-grid">
            <label className="form-field">
              <span>First Name</span>
              <input
                className="input"
                type="text"
                value={filters.firstName}
                onChange={(event) => handleChange('firstName', event.target.value)}
              />
            </label>

            <label className="form-field">
              <span>Last Name</span>
              <input
                className="input"
                type="text"
                value={filters.lastName}
                onChange={(event) => handleChange('lastName', event.target.value)}
              />
            </label>

            <label className="form-field">
              <span>Email</span>
              <input
                className="input"
                type="email"
                value={filters.email}
                onChange={(event) => handleChange('email', event.target.value)}
              />
            </label>

            <label className="form-field">
              <span>Department</span>
              <select
                className="input"
                value={filters.department}
                onChange={(event) => handleChange('department', event.target.value)}
              >
                <option value="">All</option>
                {DEPARTMENTS.map((department) => (
                  <option key={department} value={department}>
                    {department}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <footer className="dialog-footer">
          <button type="button" className="button secondary" onClick={onReset}>
            Reset
          </button>
          <div className="dialog-footer-right">
            <button type="button" className="button secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="button" className="button primary" onClick={onApply}>
              Apply
            </button>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default FilterDialog
