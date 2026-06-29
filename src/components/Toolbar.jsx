function Toolbar({
  searchTerm,
  onSearchChange,
  onOpenFilters,
  onOpenCreateForm,
  activeFilterCount,
}) {
  return (
    <div className="toolbar">
      <input
        className="input search-input"
        type="search"
        placeholder="Search by name, email, or department"
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
      />
      <div className="toolbar-actions">
        <button type="button" className="button secondary" onClick={onOpenFilters}>
          Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}
        </button>
        <button type="button" className="button primary" onClick={onOpenCreateForm}>
          Add User
        </button>
      </div>
    </div>
  )
}

export default Toolbar
