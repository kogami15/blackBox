import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getItemById } from '../api/items.js';
import StatusMessage from '../components/StatusMessage.jsx';

function ItemDetail() {
  const { id } = useParams();
  const itemId = Number(id);
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    getItemById(itemId)
      .then((foundItem) => setItem(foundItem))
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, [itemId]);

  if (loading) return <div className="page-wrap page-state"><StatusMessage>Opening robotics tool record...</StatusMessage></div>;
  if (error) return <div className="page-wrap page-state"><StatusMessage type="error">{error}</StatusMessage></div>;
  if (!item) return <section className="page-wrap not-found-inline"><div className="eyebrow">RECORD ERROR / 404</div><h1>TOOL NOT <em>FOUND.</em></h1><p>The requested equipment ID does not exist in this archive.</p><Link className="button button-primary" to="/items">← BACK TO TOOL ARCHIVE</Link></section>;

  return (
    <section className="page-wrap detail-page">
      <div className="page-kicker"><span>BLACKBOX / ROBOTICS TOOL INSPECTION</span><span>RECORD {String(item.id).padStart(3, '0')}</span></div>
      <Link className="back-link" to="/items">← RETURN TO ROBOTICS ARCHIVE</Link>
      <div className="detail-layout">
        <div className="detail-main"><div className="eyebrow">{item.code} / {item.category}</div><h1>{item.name}<span className="orange-period">.</span></h1><p className="detail-lead">{item.description}</p><div className="detail-rule" /><div className="eyebrow">PRIMARY APPLICATION / 01</div><h2>FIELD <em>USE.</em></h2><p className="use-case">{item.useCase}</p><Link className="button button-primary" to="/items">BACK TO TOOL ARCHIVE <span>←</span></Link></div>
        <aside className="detail-side"><div className="detail-photo-wrap"><img className="detail-photo" src={item.image} alt={item.name} /></div><div className="metadata-panel"><div><span>RECORD ID</span><b>BX-{String(item.id).padStart(3, '0')}</b></div><div><span>CATEGORY</span><b>{item.category.toUpperCase()}</b></div><div><span>CLASSIFICATION</span><b>EDUCATIONAL</b></div><div><span>STATUS</span><b className="status-live">CATALOGUED</b></div></div></aside>
      </div>
    </section>
  );
}

export default ItemDetail;