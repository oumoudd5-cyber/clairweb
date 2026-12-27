"use client";

import { useState } from "react";

const copy = {
  fr: {
    nav: ["Comment ça marche", "Ce qui est inclus", "Tarifs"],
    eyebrow: "POUR LES ENTREPRISES DE SERVICES DU GRAND MONTRÉAL",
    headline: "Votre savoir-faire mérite un site à sa hauteur.",
    sub: "Un site web professionnel, clair et bilingue — conçu autour de votre entreprise, sans vous perdre dans la technique.",
    cta: "Décrire mon entreprise",
    secondary: "Voir comment ça marche",
    proof: ["Pensé pour le mobile", "Français et anglais", "Accompagnement humain"],
    sectionLabel: "SIMPLE DU DÉBUT À LA FIN",
    sectionTitle: "Vous connaissez votre métier. On s’occupe du web.",
    steps: [
      ["01", "Vous nous expliquez", "Quelques informations sur vos services, votre secteur et ce que vos clients doivent savoir."],
      ["02", "On prépare votre site", "Une première version adaptée à votre entreprise, que vous pouvez consulter et faire ajuster."],
      ["03", "Vous approuvez, on accompagne", "Votre site est publié après votre accord. Nous vous aidons à le garder à jour."]
    ],
    includedLabel: "L’ESSENTIEL, BIEN FAIT",
    includedTitle: "Tout ce qu’il faut pour inspirer confiance en ligne.",
    features: [
      ["Un design sur mesure", "Une présentation cohérente avec vos services et votre identité."],
      ["Une expérience mobile", "Un site facile à consulter sur téléphone, tablette et ordinateur."],
      ["Une base SEO soignée", "Structure, titres et informations utiles pour aider les moteurs de recherche à comprendre votre activité."],
      ["Des contacts simplifiés", "Bouton d’appel, courriel et formulaire selon vos besoins."],
      ["Hébergement et entretien", "Un accompagnement technique pour maintenir votre site en bon état."],
      ["FR / EN", "Une expérience bilingue pour rejoindre davantage de clients du Grand Montréal."]
    ],
    priceLabel: "UNE OFFRE DE DÉPART, SANS SURPRISE",
    priceTitle: "Un site professionnel. Un service simple.",
    price: "À partir de 99 $",
    priceUnit: "/ mois",
    priceNote: "Le prix final dépend des pages et fonctionnalités nécessaires. Aucun engagement technique avant d’avoir validé ensemble le périmètre.",
    priceCta: "Parler de mon projet",
    faqTitle: "Des questions ?",
    faq: [
      ["Est-ce que le site sera vraiment adapté à mon entreprise ?", "Oui. Le contenu et la structure sont préparés à partir des informations que vous fournissez. Vous validez la version avant sa publication."],
      ["Est-ce que vous garantissez une première position sur Google ?", "Non. Personne ne peut garantir un classement. Nous mettons en place des fondations techniques et éditoriales propres, puis nous pouvons suivre les performances."],
      ["Puis-je demander des changements ?", "Oui. Les ajustements inclus et leur fréquence sont définis clairement dans votre offre avant le démarrage."]
    ],
    bottomTitle: "Prêt à rendre votre entreprise plus visible ?",
    bottomSub: "Décrivez-nous votre activité. On vous répond par écrit avec les prochaines étapes.",
    bottomCta: "Commencer mon projet",
    footer: "Créé pour les petites entreprises du Grand Montréal."
  },
  en: {
    nav: ["How it works", "What’s included", "Pricing"],
    eyebrow: "FOR SERVICE BUSINESSES IN GREATER MONTREAL",
    headline: "Your work deserves a website that does it justice.",
    sub: "A professional, clear, bilingual website built around your business — without the technical headaches.",
    cta: "Tell us about your business",
    secondary: "See how it works",
    proof: ["Designed for mobile", "English and French", "Human support"],
    sectionLabel: "SIMPLE FROM START TO FINISH",
    sectionTitle: "You know your trade. We take care of the web.",
    steps: [
      ["01", "Tell us what you do", "A few details about your services, service area and what customers need to know."],
      ["02", "We prepare your website", "A first version tailored to your business, ready for you to review and request changes."],
      ["03", "You approve, we support", "Your website goes live only after your approval. We help you keep it up to date."]
    ],
    includedLabel: "THE ESSENTIALS, DONE RIGHT",
    includedTitle: "Everything you need to build trust online.",
    features: [
      ["A tailored design", "A clear presentation built around your services and identity."],
      ["Mobile-friendly", "Easy to use on phones, tablets and computers."],
      ["Solid SEO foundations", "Structure, titles and useful information that help search engines understand your business."],
      ["Simple ways to reach you", "Call button, email and contact form based on your needs."],
      ["Hosting and upkeep", "Technical support to help keep your website in good shape."],
      ["English / French", "A bilingual experience for more customers across Greater Montreal."]
    ],
    priceLabel: "A CLEAR STARTING OFFER",
    priceTitle: "A professional website. A simple service.",
    price: "From $99",
    priceUnit: "/ month",
    priceNote: "Final pricing depends on the pages and features your business needs. We agree on the scope before work begins.",
    priceCta: "Discuss my project",
    faqTitle: "Frequently asked questions",
    faq: [
      ["Will the website fit my business?", "Yes. The content and structure are based on the information you provide. You review and approve the website before it is published."],
      ["Do you guarantee a top Google ranking?", "No one can guarantee rankings. We build sound technical and content foundations, and can help track performance over time."],
      ["Can I request changes?", "Yes. Included updates and their frequency are clearly defined in your offer before we begin."]
    ],
    bottomTitle: "Ready to make your business easier to find?",
    bottomSub: "Tell us what you do. We’ll reply in writing with clear next steps.",
    bottomCta: "Start my project",
    footer: "Made for small businesses in Greater Montreal."
  }
};

export default function Home() {
  const [lang, setLang] = useState<"fr" | "en">("fr");
  const t = copy[lang];
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main>
      <header className="nav-wrap">
        <nav className="nav container">
          <a className="brand" href="#" aria-label="ClairWeb home"><span className="brand-mark">c.</span><span>clair<span className="brand-light">web</span></span></a>
          <div className="nav-links">
            <a href="#process">{t.nav[0]}</a><a href="#included">{t.nav[1]}</a><a href="#pricing">{t.nav[2]}</a>
          </div>
          <div className="nav-actions">
            <button className="lang" onClick={() => setLang(lang === "fr" ? "en" : "fr")} aria-label="Change language">{lang === "fr" ? "EN" : "FR"} ↗</button>
            <a className="nav-cta" href="mailto:bonjour@clairweb.ca">{t.cta}</a>
          </div>
        </nav>
      </header>

      <section className="hero container">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" />{t.eyebrow}</div>
          <h1>{t.headline}</h1>
          <p className="hero-sub">{t.sub}</p>
          <div className="hero-actions"><a className="button button-dark" href="mailto:bonjour@clairweb.ca">{t.cta} <span>↗</span></a><a className="text-link" href="#process">{t.secondary} <span>↓</span></a></div>
          <div className="proof">{t.proof.map((item) => <span key={item}><i>✓</i>{item}</span>)}</div>
        </div>
        <div className="hero-art" aria-label="Illustration of a business website preview">
          <div className="art-glow" />
          <div className="browser-card">
            <div className="browser-top"><div className="browser-dots"><i/><i/><i/></div><span>votreentreprise.ca</span><span className="browser-menu">•••</span></div>
            <div className="mock-site">
              <div className="mock-nav"><b>ATELIER <em>LOCAL</em></b><span>Services　 À propos　 Contact</span></div>
              <div className="mock-content"><small>AU SERVICE DE VOTRE QUARTIER</small><h3>Du travail bien fait.<br/><i>En toute confiance.</i></h3><p>Un service attentionné, près de chez vous.</p><span className="mock-button">Demander une estimation ↗</span></div>
              <div className="mock-photo"><div className="photo-sun"/><div className="photo-house"><span/></div><div className="photo-ground"/></div>
            </div>
          </div>
          <div className="float-note"><span className="note-icon">✳</span><span><b>À votre image</b><small>Pas un modèle générique</small></span></div>
          <div className="float-tag">FR <span>·</span> EN</div>
        </div>
      </section>

      <section className="process section" id="process"><div className="container">
        <div className="section-head"><div><div className="eyebrow">{t.sectionLabel}</div><h2>{t.sectionTitle}</h2></div><div className="section-side">01 <span>/ 03</span></div></div>
        <div className="steps">{t.steps.map((s) => <article className="step" key={s[0]}><span className="step-number">{s[0]}</span><h3>{s[1]}</h3><p>{s[2]}</p><span className="step-arrow">↗</span></article>)}</div>
      </div></section>

      <section className="included section" id="included"><div className="container">
        <div className="eyebrow">{t.includedLabel}</div><h2 className="included-title">{t.includedTitle}</h2>
        <div className="features">{t.features.map((f, i) => <article className="feature" key={f[0]}><span className="feature-icon">{["✳","▣","⌕","↗","◌","文"][i]}</span><h3>{f[0]}</h3><p>{f[1]}</p></article>)}</div>
      </div></section>

      <section className="pricing section" id="pricing"><div className="container pricing-inner">
        <div><div className="eyebrow">{t.priceLabel}</div><h2>{t.priceTitle}</h2><p className="price-note">{t.priceNote}</p></div>
        <div className="price-card"><div className="price">{t.price}<small>{t.priceUnit}</small></div><p>{lang === "fr" ? "Une solution adaptée à la réalité de votre entreprise." : "A solution shaped around the reality of your business."}</p><a className="button button-dark" href="mailto:bonjour@clairweb.ca">{t.priceCta} <span>↗</span></a><small className="price-foot">{lang === "fr" ? "Devis confirmé avant tout engagement." : "Quote confirmed before any commitment."}</small></div>
      </div></section>

      <section className="faq section"><div className="container faq-layout"><h2>{t.faqTitle}</h2><div className="faq-list">{t.faq.map((f, i) => <div className="faq-item" key={f[0]}><button onClick={() => setOpenFaq(openFaq === i ? null : i)}><span>{f[0]}</span><b>{openFaq === i ? "−" : "+"}</b></button>{openFaq === i && <p>{f[1]}</p>}</div>)}</div></div></section>

      <section className="closing"><div className="container closing-inner"><div><div className="eyebrow">CLAIRWEB · GRAND MONTRÉAL</div><h2>{t.bottomTitle}</h2><p>{t.bottomSub}</p></div><a className="button button-light" href="mailto:bonjour@clairweb.ca">{t.bottomCta} <span>↗</span></a></div></section>
      <footer className="footer container"><a className="brand" href="#"><span className="brand-mark">c.</span><span>clair<span className="brand-light">web</span></span></a><p>{t.footer}</p><span>© {new Date().getFullYear()} ClairWeb</span></footer>
    </main>
  );
}
