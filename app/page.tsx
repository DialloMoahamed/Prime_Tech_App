// app/pages/page.tsx

import React from 'react';
import Header from './components/Header';   // Importation du Header
import MyNewSlider from './components/MyNewSlider'; // Importation du nouveau slider

import Card from './components/Card';       // Importation de la Card
import Footer from './components/Footer';   // Importation du Footer


// Définissez vos données pour le slider et les cartes
const sliderImages = [
  { src: '/images (1).jpeg', className: 'slider-image', alt: 'Image 1' },
  { src: '/images (2).jpeg', className: 'slider-image', alt: 'Image 2' },
  { src: '/images (3).jpeg', className: 'slider-image', alt: 'Image 3' },
  { src: '/images (4).jpeg', className: 'slider-image', alt: 'Image 4' },
  { src: '/images.jpeg', className: 'slider-image', alt: 'Image 5' },
];

function HomePage() {
  return (
    <div>
      <Header /> 
      <main>
        <section >
          <MyNewSlider images={sliderImages} /> 
        </section>
        <div className="hero-section" style={{ textAlign: 'center', padding: '4rem' }}>
          <h1>LA FACTURE CERTIFIEE AVEC ZERO TRACAS !</h1>
          <p>Nous saurons vous offrir des machines de certification de facture de qualité , adaptées à vos besoins.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10rem' }}>
            {/* Utilisation réutilisable du composant Card avec des données différentes */}
            
            <Card
              title="Offre Spéciale 1 🎁✨"
              description="Découvrez notre offre spéciale du 01 juillet jusqu' au 30 juillet avec une réduction de 10%."
              imageUrl="/téléchargement (1).png"
            />
            <Card
              title="Offre Spéciale 2 🎁✨"
              description="Découvrez notre offre spéciale du mois de décembre avec une réduction de 20%."
              imageUrl="/téléchargement.png"
            />
           
          </div>
          <h1>Pourquoi nous choisir</h1>
          <picture className='emoji'>🤔</picture>
          <p>Nous sommes spécialisés dans la vente de machines de certification de facture, offrant des produits de haute qualité et un service client exceptionnel.</p>
            <p>Notre équipe est dédiée à vous fournir les meilleures solutions pour vos besoins en certification de facture.</p>
            <p>Nous nous engageons à vous offrir des produits fiables et un support technique de qualité.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Card
              title="Inspirez la confiance"
              description="En delivrant les factures certifiées, vous inspirez la confiance à vos partenaires"
              imageUrl=""
            />
            <Card
              title="Soyez proffessionnel"
              description="En delivrant les factures certifiées, vous etes encore plus professionnel"
              imageUrl=""
            />
            <Card
              title="Soyez authentique"
              description="En delivrant les factures certifiées, vous imposez votre présence"
              imageUrl=""
            />
          </div>
        </div>
      </main>

      <Footer /> {/* Utilisation du composant Footer */}
    </div>
  );
}

export default HomePage;