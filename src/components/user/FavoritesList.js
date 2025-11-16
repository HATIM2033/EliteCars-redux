import React from 'react';

export default function FavoritesList({ items = [] }) {
  if (!items.length) return <div className="favorites empty">You have no favorites yet.</div>;
  return (
    <ul className="favorites-list">
      {items.map(item => (
        <li key={item.id}>{item.make} {item.model} — ${item.price}</li>
      ))}
    </ul>
  );
}
