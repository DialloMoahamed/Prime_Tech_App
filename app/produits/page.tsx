// app/produits/page.tsx
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Card from '../components/Card';
import Link from 'next/link';


function ProduitsPage() {
  return (
    <div>
      <Header />
      <main>
        <section style={{ padding: '3rem 1rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Nos Machines de Certification</h1>
          <p style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto' }}>
            Découvrez notre gamme complète de machines de certification de facture, conçues pour répondre aux exigences fiscales actuelles et aux besoins de votre entreprise.
          </p>
        </section>

        <section style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10rem' }}>
          <Card
            title="Machine Standard"
            description="Idéale pour les petites entreprises, simple à utiliser et conforme aux normes en vigueur."
            imageUrl="/téléchargement (1).png"
          />
          <Card
            title="Machine Avancée"
            description="Fonctionnalités améliorées, idéale pour les structures ayant un volume de facturation important."
            imageUrl="/téléchargement.png"
          />
          <Card
            title="Pack PME"
            description="Un pack complet incluant la machine, les accessoires et le service d’installation."
            imageUrl="/machine3.jpg"
          />
          <Card
            title="Offre Spéciale 🎁"
            description="Profitez d’une réduction exceptionnelle sur notre modèle phare. Offre limitée !"
            imageUrl="/téléchargement.png"
          />
        </section>

        <section style={{ backgroundColor: '#f9f9f9', padding: '3rem 1rem', textAlign: 'center' }}>
          <h2>Pourquoi choisir nos produits ?</h2>
          <ul style={{ maxWidth: '800px', margin: '1rem auto', listStyle: 'disc', textAlign: 'left', paddingLeft: '2rem' }}>
            <li>✅ Machines homologuées et 100% conformes aux réglementations fiscales</li>
            <li>✅ Installation et formation incluses sur demande</li>
            <li>✅ Assistance technique réactive 7j/7</li>
            <li>✅ Tarifs compétitifs adaptés à tous les budgets</li>
          </ul>
        </section>

        <section style={{ textAlign: 'center', padding: '2rem' }}>
          <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
            Vous avez besoin d’un conseil ou d’un devis personnalisé ?
          </p>
          <Link href="/contact">
            <button style={{
              padding: '1rem 2rem',
              backgroundColor: '#0070f3',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1rem',
              cursor: 'pointer',
            }}>
              Contactez-nous
            </button>
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default ProduitsPage;
