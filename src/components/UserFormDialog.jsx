import { useState, useEffect } from 'react'
import { DEPARTMENTS } from '../constants/departments'
import { normalizeFormUser, validateUserForm } from '../utils/userTransformers'

function UserFormDialog({ isOpen, mode, initialUser, isLoading = false, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    department: '',
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (isOpen && initialUser) {
      setFormData({
        firstName: initialUser.firstName,
        lastName: initialUser.lastName,
        email: initialUser.email,
        department: initialUser.department,
      })
      setErrors({})
    } else if (isOpen) {
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        department: '',
      })
      setErrors({})
    }
  }, [isOpen, initialUser])

  if (!isOpen) {
    return null
  }

  const handleChange = (field, value) => {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const validationErrors = validateUserForm(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setIsSubmitting(true)
    try {
      const normalized = normalizeFormUser(formData, initialUser?.id ?? null)
      await onSubmit(normalized)
      onClose()
    } finally {
      setIsSubmitting(false)
    }
  }

  const title = mode === 'edit' ? 'Edit User' : 'Add User'

  return (
    <div className="backdrop" onClick={onClose}>
      <div className="dialog" onClick={(event) => event.stopPropagation()}>
        <header className="dialog-header">
          <h2>{title}</h2>
        </header>
        <form onSubmit={handleSubmit} noValidate>
          <div className="dialog-body">
            {isLoading ? (
              <div className="loading-state">Loading user details…</div>
            ) : (
            <div className="form-grid">
              <label className="form-field" htmlFor="user-first-name">
                <span>
                  First Name <span className="required">*</span>
                </span>
                <input
                  id="user-first-name"
                  className={`input ${errors.firstName ? 'input-error' : ''}`}
                  type="text"
                  value={formData.firstName}
                  onChange={(event) => handleChange('firstName', event.target.value)}
                />
                {errors.firstName ? (
                  <span className="field-error">{errors.firstName}</span>
                ) : null}
              </label>

              <label className="form-field" htmlFor="user-last-name">
                <span>
                  Last Name <span className="required">*</span>
                </span>
                <input
                  id="user-last-name"
                  className={`input ${errors.lastName ? 'input-error' : ''}`}
                  type="text"
                  value={formData.lastName}
                  onChange={(event) => handleChange('lastName', event.target.value)}
                />
                {errors.lastName ? (
                  <span className="field-error">{errors.lastName}</span>
                ) : null}
              </label>

              <label className="form-field" htmlFor="user-email">
                <span>
                  Email <span className="required">*</span>
                </span>
                <input
                  id="user-email"
                  className={`input ${errors.email ? 'input-error' : ''}`}
                  type="email"
                  value={formData.email}
                  onChange={(event) => handleChange('email', event.target.value)}
                />
                {errors.email ? <span className="field-error">{errors.email}</span> : null}
              </label>

              <label className="form-field" htmlFor="user-department">
                <span>
                  Department <span className="required">*</span>
                </span>
                <select
                  id="user-department"
                  className={`input ${errors.department ? 'input-error' : ''}`}
                  value={formData.department}
                  onChange={(event) => handleChange('department', event.target.value)}
                >
                  <option value="">Select department</option>
                  {DEPARTMENTS.map((department) => (
                    <option key={department} value={department}>
                      {department}
                    </option>
                  ))}
                </select>
                {errors.department ? (
                  <span className="field-error">{errors.department}</span>
                ) : null}
              </label>
            </div>
            )}
          </div>

          <footer className="dialog-footer">
            <button type="button" className="button secondary" onClick={onClose} disabled={isSubmitting || isLoading}>
              Cancel
            </button>
            <button type="submit" className="button primary" disabled={isSubmitting || isLoading}>
              {isSubmitting ? 'Saving…' : 'Save'}
            </button>
          </footer>
        </form>
      </div>
    </div>
  )
}

export default UserFormDialog
