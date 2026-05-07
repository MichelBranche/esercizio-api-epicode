import React from 'react';
import { useFavorites } from '../context/FavoritesContext';

const CountryCard = ({ country }) => {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  
  const name = country.name?.common || "Sconosciuto";
  const capital = country.capital ? country.capital[0] : "N/D";
  const population = country.population ? country.population.toLocaleString() : "N/D";
  const flag = country.flags?.png || country.flags?.svg;
  
  const favorite = isFavorite(name);

  return (
    <div className="country-card">
      {flag && <img src={flag} alt={`Bandiera di ${name}`} className="country-flag" />}
      <div className="country-info">
        <h3>{name}</h3>
        <p><strong>Capitale:</strong> {capital}</p>
        <p><strong>Popolazione:</strong> {population}</p>
        
        <button 
          className={`favorite-btn ${favorite ? 'remove' : 'add'}`}
          onClick={() => favorite ? removeFavorite(name) : addFavorite(country)}
        >
          {favorite ? 'Rimuovi dai Preferiti' : 'Aggiungi ai Preferiti'}
        </button>
      </div>
    </div>
  );
};

export default CountryCard;
