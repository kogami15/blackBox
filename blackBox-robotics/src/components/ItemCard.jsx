import { Link } from 'react-router-dom';
import Card from './Card.jsx';

function ItemCard({ item, isFavourite = false, onToggleFavourite }) {
  return (
    <Card className="equipment-card">
      <div className="card-topline"><span>RECORD / {String(item.id).padStart(2, '0')}</span><span className="card-dot" /></div>
      <div className="instrument-photo-wrap">
        <img className="instrument-photo" src={item.image} alt={item.name} loading="lazy" />
      </div>
      <div className="card-category">{item.category}</div>
      <h3>{item.name}</h3>
      <p className="card-description">{item.description}</p>
      <div className="card-actions">
        <Link className="text-link" to={`/items/${item.id}`}>VIEW DETAILS <span>↗</span></Link>
        {onToggleFavourite && <button className={`favourite-button ${isFavourite ? 'is-favourite' : ''}`} type="button" onClick={() => onToggleFavourite(item.id)} aria-label={isFavourite ? `Remove ${item.name} from saved items` : `Save ${item.name}`}>{isFavourite ? '★' : '☆'}</button>}
      </div>
    </Card>
  );
}

export default ItemCard;