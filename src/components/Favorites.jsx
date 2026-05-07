import React from 'react';
import { useFavorites } from '../context/FavoritesContext';
import CountryCard from './CountryCard';

const Favorites = () => {
  const { favorites } = useFavorites();

  if (!favorites || favorites.length === 0) {
    return (
      <div className="favorites-section empty">
        <h2>I tuoi Preferiti</h2>
        <p>Nessun paese aggiunto ai preferiti. Cerca un paese e clicca su "Aggiungi ai Preferiti".</p>
      </div>
    );
  }

  return (
    <div className="favorites-section">
      <h2>I tuoi Preferiti</h2>
      <div className="cards-grid">
        {favorites.map((country, index) => (
          <CountryCard key={`fav-${country.name.common}-${index}`} country={country} />
        ))}
      </div>
    </div>
  );
};

export default Favorites;
