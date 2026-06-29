function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmLabel,
  onConfirm,
  onCancel,
  isProcessing = false,
}) {
  if (!isOpen) {
    return null
  }

  return (
    <div className="backdrop" onClick={onCancel}>
      <div className="dialog" onClick={(event) => event.stopPropagation()}>
        <header className="dialog-header">
          <h2>{title}</h2>
        </header>
        <div className="dialog-body">
          <p>{message}</p>
        </div>
        <footer className="dialog-footer">
          <button type="button" className="button secondary" onClick={onCancel} disabled={isProcessing}>
            Cancel
          </button>
          <button type="button" className="button danger" onClick={onConfirm} disabled={isProcessing}>
            {isProcessing ? 'Deleting…' : confirmLabel}
          </button>
        </footer>
      </div>
    </div>
  )
}

export default ConfirmDialog
