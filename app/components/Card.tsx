// app/components/Card.tsx

import React from 'react';

interface CardProps {
  title: string;
  description: string;
  imageUrl?: string; // Image est optionnelle
  linkUrl?: string; // Lien est optionnel
}

const Card: React.FC<CardProps> = ({ title, description, imageUrl }) => {
  return (
    <div
      style={{
        borderRadius: '8px',
        padding: '3rem',
        margin: '2rem',
        maxWidth: '300px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        backgroundColor:'hsl(42, 100.00%, 50.20%)',
        color: '#333',
      }}
    >
      {imageUrl && (
        <img
          src={imageUrl}
          alt={title}
          style={{ maxWidth: '100%', height: 'auto', borderRadius: '4px' }}
        />
      )}
      <h3 style={{ marginBottom: '0.5rem' }}>{title}</h3>
      <p style={{ fontSize: '0.9rem', color: '#555' }}>{description}</p>
    </div>
  );
};

export default Card;