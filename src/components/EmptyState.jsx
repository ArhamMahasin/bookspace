function EmptyState({
  icon = "⌕",
  title = "No data found",
  message = "There is nothing to display at the moment.",
  actionLabel,
  onAction,
}) {
  return (
    <div className="empty-state">
      {icon && <div className="empty-icon">{icon}</div>}

      <h3>{title}</h3>

      <p>{message}</p>

      {actionLabel && onAction && (
        <button type="button" className="retry-button" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export default EmptyState;
