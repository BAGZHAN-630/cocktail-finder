export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="state" role="alert">
      <h3>Something went wrong</h3><p>{message}</p>
      {onRetry && <button type="button" className="button" onClick={onRetry}>Try Again</button>}
    </div>
  )
}
