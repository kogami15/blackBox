import { useEffect, useState } from 'react';
import { getItems } from '../api/items.js';
import ItemCard from '../components/ItemCard.jsx';
import SearchBar from '../components/SearchBar.jsx';
import StatusMessage from '../components/StatusMessage.jsx';

function Items() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [favourites, setFavourites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getItems()
      .then((data) => setItems(data))
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, []);

  // filter() creates a new array and does not modify the original archive data.
  const filteredItems = items.filter((item) => item.name.toLowerCase().includes(search.toLowerCase().trim()));

  function handleToggleFavourite(id) {
    setFavourites((currentFavourites) => currentFavourites.includes(id)
      ? currentFavourites.filter((favouriteId) => favouriteId !== id)
      : [...currentFavourites, id]);
  }

  if (loading) return <div className="page-wrap page-state"><StatusMessage>Loading robotics tool records...</StatusMessage></div>;
  if (error) return <div className="page-wrap page-state"><StatusMessage type="error">{error}</StatusMessage></div>;

  return (
    <section className="page-wrap catalogue-page">
      <div className="page-kicker"><span>BLACKBOX / DIRECTORY</span><span>INDEX 001—008</span></div>
      <div className="catalogue-heading"><div><div className="eyebrow">02 / ROBOTICS TOOLS DATABASE</div><h1>ROBOTICS<br /><em>TOOLS ARCHIVE.</em></h1><p className="page-intro">A working index of components used to build, control, sense, power, and move robots.</p></div><div className="total-counter"><strong>{String(items.length).padStart(2, '0')}</strong><span>RECORDS<br />INDEXED</span></div></div>
      <div className="catalogue-toolbar"><SearchBar search={search} onSearchChange={setSearch} onClear={() => setSearch('')} /><div className="result-count">SHOWING <b>{filteredItems.length}</b> OF <b>{items.length}</b> TOOLS</div></div>
      <div className="equipment-grid">{filteredItems.map((item) => <ItemCard key={item.id} item={item} isFavourite={favourites.includes(item.id)} onToggleFavourite={handleToggleFavourite} />)}</div>
      {filteredItems.length === 0 && <StatusMessage type="empty">No robotics tools match “{search}”. Try another tool name or clear your search.</StatusMessage>}
      <div className="catalogue-footnote"><span>END OF INDEX / 008</span><span>{favourites.length} SAVED FOR QUICK REFERENCE</span></div>
    </section>
  );
}

export default Items;