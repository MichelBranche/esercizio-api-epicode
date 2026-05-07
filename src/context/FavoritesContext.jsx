import React, { createContext, useState, useContext } from 'react';

const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  const addFavorite = (country) => {
    if (!favorites.find(fav => fav.name.common === country.name.common)) {
      setFavorites([...favorites, country]);
    }
  };

  const removeFavorite = (countryName) => {
    setFavorites(favorites.filter(country => country.name.common !== countryName));
  };

  const isFavorite = (countryName) => {
    return favorites.some(country => country.name.common === countryName);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoritesContext);
