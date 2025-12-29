// app/components/Footer.tsx

import React from 'react';
import { text } from 'stream/consumers';

const Footer: React.FC = () => {
  return (
    <footer style={{
      backgroundColor: '#007AFF',
      color: '#FFB301',
      padding: '1.5rem',
      marginTop: '2rem',
      fontSize: '0.9rem',
      height: '17rem',
    }}>

      <div>
        <div style={{ display: 'flex', gap: '8rem' }}>
          <img src="/logo.jpeg" alt="" className='imge'/>
          <div>
            <h1 style={{ color: '#FFB301', textDecoration: 'underline' }}>Lien rapide</h1>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li><a href="/" style={{ color: '#FFB301', textDecoration: 'none' }}>Accueil</a></li><br />
              <li><a href="/about" style={{ color: '#FFB301', textDecoration: 'none' }}>À Propos</a></li><br />
              <li><a href="/produits" style={{ color: '#FFB301', textDecoration: 'none' }}>Produits</a></li><br />
              <li><a href="/contact" style={{ color: '#FFB301', textDecoration: 'none' }}>Contact</a></li>
            </ul>
          </div>
          <div>
            <h1 style={{ color: '#FFB301', textDecoration: 'underline' }}>À propos</h1>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ color: '#FFB301', textDecoration: 'none' }}>Certification de Facture</li><br />
              <li style={{ color: '#FFB301', textDecoration: 'none' }}>Impression de Facture</li><br />
              <li style={{ color: '#FFB301', textDecoration: 'none' }}>Autres Produits</li>
            </ul>
          </div>
          <div>
            <h1 style={{ color: '#FFB301', textDecoration: 'underline' }}>Coordonnées</h1>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ color: '#FFB301', textDecoration: 'none' }}>Niamey face stade du 29 Juillet, Niamey, Niger</li><br />
              <li style={{ color: '#FFB301', textDecoration: 'none' }}>Téléphone: +227 86 18 31 97</li><br />  
              <li style={{ color: '#FFB301', textDecoration: 'none' }}> Email: www.primetech-ne.com</li>  
            </ul>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1rem' }}>
          <a href="https://www.facebook.com/primetechniger?locale=fr_FR"><img src="/facebook (1).png" alt="" style={{width: '1.5em'}}/></a>
          <a href=""><img src="/instagram.png" alt="" style={{width: '1.5em'}}/></a>
          <a href=""><img src="/twitter.png" alt="" style={{width: '1.5em'}}/></a>
          <a href=""><img src="/youtube.png" alt="" style={{width: '1.5em'}}/></a>
        </div>
        
        <p style={{ textAlign: 'center', marginTop: '2rem' }}>
          © 2025 Prime Tech. Tous droits réservés.
        </p>
      </div>
    
    </footer>
  );
};

export default Footer;