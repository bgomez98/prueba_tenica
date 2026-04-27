import './states.css';

interface EmptyStateProps {
  title?: string;
  description?: string;
}

const EmptyState = ({ title = 'No hay productos', description = 'Vuelve más tarde.' }: EmptyStateProps) => {
  return (
    <div className="state">
      <p className="state__title">{title}</p>
      <p className="state__description">{description}</p>
    </div>
  );
};

export default EmptyState;
