import React from 'react';
import CountryCard from './CountryCard';

const CountryList = ({ countries, loading, error }) => {
  if (loading) return <p className="status-message">Ricerca in corso...</p>;
  if (error) return <p className="status-message error">{error}</p>;
  if (!countries || countries.length === 0) return null;

  return (
    <div className="country-list">
      <h2>Risultati Ricerca</h2>
      <div className="cards-grid">
        {countries.map((country, index) => (
          <CountryCard key={`${country.name.common}-${index}`} country={country} />
        ))}
      </div>
    </div>
  );
};

export default CountryList;
