import { createContext, useContext, useEffect, useState } from 'react';

const FavContext = createContext();
const KEY = 'bozor_fav';

export const FavoriteProvider = ({ children }) => {
  const [ids, setIds] = useState(() => {
    try { const s = localStorage.getItem(KEY); return s ? JSON.parse(s) : []; } catch { return []; }
  });

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(ids)); }, [ids]);

  const toggle = async (productId) => {
    setIds(prev => prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]);
    return !ids.includes(productId);
  };

  const isFav = (productId) => ids.includes(productId);

  // favorites as objects for Favorites page compatibility
  const favorites = ids.map(id => ({ _id: id, product: { _id: id } }));

  return (
    <FavContext.Provider value={{ favorites, ids, toggle, isFav, count: ids.length }}>
      {children}
    </FavContext.Provider>
  );
};

export const useFavorite = () => useContext(FavContext);
