import React from 'react';
import Header from '../components/Header';   // Importation du Header
import Footer from '../components/Footer';   // Importation du Footer



function ContactPage() {
  return (
    <div>
      <Header /> 
      <main>
        <h1 style={{ fontSize: '2.5rem', textAlign: 'center' }}>Contactez-nous</h1>
         <p style={{ fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
            Une question, une demande de devis, ou besoin d'assistance ? N'hésitez pas à remplir le formulaire ci-dessous. Notre équipe vous répondra dans les plus brefs délais.
          </p>
        <section style={{ padding: '2rem',  }}>

          <form style={{ padding: '2rem', maxWidth: '500px', margin: '0 auto', backgroundColor: 'hsl(42, 100.00%, 50.20%)', color: '#333'}} method="post" action="/api/contact">
            <label>Nom</label>
            <input type="text" name="name" placeholder='Veuillez entrer votre nom' required/>
            <br />
            <label>Email</label>
            <input type="email" name="email" placeholder='Veuillez entrer votre email' required />
            <br />
            <label>Message</label>
            <textarea name="message" placeholder='Veuillez entrer votre message' required></textarea>
            <br />
            <button type="submit">Envoyer</button>
          </form>
        </section>
        <section style={{ textAlign: 'center', padding: '3rem 1rem' }}>
          <p style={{ fontSize: '1.1rem' }}>
            Vous pouvez aussi nous joindre par téléphone au <strong>+227 86 18 31 97</strong> ou par email à <strong>www.primetech-ne.com</strong>
          </p>
        </section>

      </main>
      <Footer />
    </div>
  );
}
export default ContactPage;                 