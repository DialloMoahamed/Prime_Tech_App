// app/about/page.tsx
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Link from 'next/link';


function AboutPage() {
  return (
    <div>
      <Header />
      <main>
        <section style={{ padding: '3rem 1rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>À Propos de PrimeTech</h1>
          <p style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto' }}>
            Depuis plusieurs années, <strong>PrimeTech</strong> accompagne les entreprises dans leur mise en conformité fiscale à travers la vente de machines de certification de factures. Notre engagement est de fournir des équipements fiables, certifiés et à la pointe de la technologie.
          </p>
        </section>

        <section style={{ padding: '3rem 1rem', backgroundColor: '#f9f9f9' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gap: '2rem' }}>
            <article>
              <h2>Notre Histoire</h2>
              <p>
                Fondée par des experts du secteur fiscal et technologique, PrimeTech est née de la volonté de simplifier l’accès aux solutions de facturation certifiées. Nous avons démarré avec une seule machine et une vision claire : <em>aider les entreprises à mieux gérer leur conformité fiscale</em>.
              </p>
            </article>

            <article>
              <h2>Nos Valeurs</h2>
              <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem' }}>
                <li><strong>Fiabilité :</strong> Nos machines sont testées et certifiées par les autorités compétentes.</li>
                <li><strong>Proximité :</strong> Nous accompagnons chaque client avec un support personnalisé.</li>
                <li><strong>Innovation :</strong> Nos équipements évoluent avec les nouvelles normes et besoins du marché.</li>
                <li><strong>Intégrité :</strong> Transparence et honnêteté dans toutes nos transactions.</li>
              </ul>
            </article>

            <article>
              <h2>Notre Équipe</h2>
              <p>
                Derrière PrimeTech se cache une équipe dynamique composée de techniciens, de conseillers clients et d’experts fiscaux. Chaque membre joue un rôle essentiel dans notre mission : garantir la satisfaction et la conformité de nos clients.
              </p>
            </article>
          </div>
        </section>

        <section style={{ padding: '3rem 1rem', textAlign: 'center' }}>
          <h2>Ils nous font confiance</h2>
          <p style={{ maxWidth: '700px', margin: '0 auto' }}>
            Des centaines de petites et moyennes entreprises utilisent déjà nos machines pour assurer une facturation légale et sécurisée.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', marginTop: '2rem' }}>
            <img src="/293605283_107012335414482_7451955488556350886_n.jpg" alt="Client 1" width={100} height={70} />
            <img src="/330454310_6007220916062518_6387672739063392730_n.jpg" alt="Client 2" width={100} height={70} />
            <img src="/345432161_247431171109103_3514439735237742202_n.jpg" alt="Client 3" width={100} height={70} />
            <img src="/449418915_446615768264195_1579963255627039322_n.jpg" alt="Client 4" width={100} height={70} />
            <img src="/461963062_2025838197853423_4638171191721057875_n.jpg" alt="Client 5" width={100} height={70} />
            <img src="/476111711_3768292503420161_5928535674476818515_n.jpg" alt="Client 6" width={100} height={70} />
            <img src="/476233089_627434493370348_7899964204157176076_n.jpg" alt="Client 7" width={100} height={70} />
            <img src="/502967939_4032581210341605_2953562582512276359_n.jpg" alt="Client 8" width={100} height={70} />
          </div>
        </section>

        <section style={{ padding: '3rem 1rem', backgroundColor: '#e6f0ff', textAlign: 'center' }}>
          <h2>Une question ? Un projet ?</h2>
          <p style={{ maxWidth: '600px', margin: '0 auto', marginBottom: '1.5rem' }}>
            Notre équipe est à votre écoute pour vous guider vers la meilleure solution de certification. N'hésitez pas à nous contacter !
          </p>
          <Link href="/contact">
            <button style={{
              padding: '1rem 2rem',
              backgroundColor: '#007AFF',
              color: '#FFB401',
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

export default AboutPage;
