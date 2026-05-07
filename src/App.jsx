import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import CountryList from './components/CountryList';
import Favorites from './components/Favorites';
import { FavoritesProvider } from './context/FavoritesContext';
import './index.css';

function App() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchCountry = async (query) => {
    setLoading(true);
    setError('');
    setCountries([]);

    try {
      const response = await fetch(`https://restcountries.com/v3.1/name/${query}`);
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Nessun paese trovato con questo nome. Prova con il nome in inglese (es. Italy invece di Italia).');
        }
        throw new Error('Errore durante la ricerca. Riprova più tardi.');
      }
      
      const data = await response.json();
      setCountries(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <FavoritesProvider>
      <div className="app-container">
        <header className="app-header">
          <h1>🌍 Country Explorer</h1>
          <p>Cerca paesi in tutto il mondo e salvali nei preferiti!</p>
        </header>

        <main className="main-content">
          <section className="search-section">
            <SearchBar onSearch={searchCountry} />
            <CountryList countries={countries} loading={loading} error={error} />
          </section>

          <hr className="divider" />

          <section className="favorites-wrapper">
            <Favorites />
          </section>
        </main>
      </div>
    </FavoritesProvider>
  );
}

export default App;