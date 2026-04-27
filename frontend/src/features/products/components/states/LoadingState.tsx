import './states.css';

interface LoadingStateProps {
  label?: string;
}

const LoadingState = ({ label = 'Cargando productos...' }: LoadingStateProps) => {
  return (
    <div className="state">
      <p className="state__label">{label}</p>
    </div>
  );
};

export default LoadingState;
