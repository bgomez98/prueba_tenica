import './states.css';

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

const ErrorState = ({ message, onRetry }: ErrorStateProps) => {
  return (
    <div className="state">
      <p className="state__label">{message}</p>
      {onRetry && (
        <div className="state__action">
          <button type="button" className="btn btn--ghost" onClick={onRetry}>
            Reintentar
          </button>
        </div>
      )}
    </div>
  );
};

export default ErrorState;
