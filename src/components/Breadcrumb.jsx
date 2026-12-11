import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/breadcrumb.css';
export default function Breadcrumb({ items }) {
  return (
    <nav className="breadcrumb" aria-label="Migas de pan">
      <ol>
        {items.map((item, i) => (
          <li key={item.path}>
            {i < items.length - 1 ? <Link to={item.path}>{item.name}</Link> : <span aria-current="page">{item.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
