"use client";

import { useState } from "react";

const copy = {
  fr: {
    nav: ["Comment ça marche", "Notre accompagnement", "Tarifs"],
    eyebrow: "POUR LES ENTREPRISES DE SERVICES DU GRAND MONTRÉAL",
    headline: "Le web devrait vous simplifier la vie. Pas vous en donner plus.",
    sub: "Un site web professionnel et un accompagnement fiable pour votre entreprise. Vous nous expliquez ce qui bloque. On vous aide à trouver la bonne solution.",
    cta: "Parler de mon projet",
    secondary: "Découvrir notre approche",
    proof: ["Un interlocuteur qui vous accompagne", "Des prix expliqués clairement", "Vous gardez le contrôle"],
    sectionLabel: "SIMPLE DU DÉBUT À LA FIN",
    sectionTitle: "Vous nous expliquez le besoin. On s’occupe du reste.",
    steps: [
      ["01", "On commence par vous écouter", "Vous nous expliquez votre activité, votre problème ou ce que vous aimeriez améliorer. Pas besoin de connaître le vocabulaire technique."],
      ["02", "On vous propose une solution claire", "Vous recevez une proposition adaptée à votre besoin, avec les étapes, le prix et ce qui est inclus."],
      ["03", "On réalise et on reste à vos côtés", "Vous validez avant publication. Ensuite, vous savez à qui écrire si votre site doit évoluer ou si un problème survient."]
    ],
    includedLabel: "L’ESSENTIEL, BIEN FAIT",
    includedTitle: "Un site utile aujourd’hui. Un soutien quand vos besoins évoluent.",
    features: [
      ["Un design sur mesure", "Une présentation cohérente avec vos services et votre identité."],
      ["Une expérience mobile", "Un site facile à consulter sur téléphone, tablette et ordinateur."],
      ["Une base SEO soignée", "Structure, titres et informations utiles pour aider les moteurs de recherche à comprendre votre activité."],
      ["Des contacts simplifiés", "Bouton d’appel, courriel et formulaire selon vos besoins."],
      ["Hébergement et entretien", "Un accompagnement technique pour maintenir votre site en bon état."],
      ["FR / EN", "Une expérience bilingue pour rejoindre davantage de clients du Grand Montréal."]
    ],
    priceLabel: "UNE OFFRE DE DÉPART, SANS SURPRISE",
    priceTitle: "Un accompagnement clair, sans mauvaises surprises.",
    price: "À partir de 99 $",
    priceUnit: "/ mois",
    priceNote: "On clarifie votre besoin avant de vous proposer un prix. Vous savez ce qui est compris, ce qui ne l’est pas et ce qui pourrait coûter plus.",
    priceCta: "Parler de mon projet",
    faqTitle: "Vous gardez le contrôle.",
    faq: [
      ["Est-ce que le site sera vraiment adapté à mon entreprise ?", "Oui. Le contenu et la structure sont préparés à partir des informations que vous fournissez. Vous validez la version avant sa publication."],
      ["Est-ce que vous garantissez une première position sur Google ?", "Non. Personne ne peut garantir un classement. Nous mettons en place des fondations techniques et éditoriales propres, puis nous pouvons suivre les performances."],
      ["Puis-je demander des changements ?", "Oui. Les ajustements inclus et leur fréquence sont définis clairement dans votre offre avant le démarrage."]
    ],
    bottomTitle: "Vous avez assez à gérer. Laissez-nous vous simplifier le web.",
    bottomSub: "Expliquez-nous ce dont votre entreprise a besoin. Nous vous répondrons clairement, sans pression et sans jargon.",
    bottomCta: "Commencer mon projet",
    footer: "Créé pour les petites entreprises du Grand Montréal."
  },
  en: {
    nav: ["How it works", "Ongoing support", "Pricing"],
    eyebrow: "FOR SERVICE BUSINESSES IN GREATER MONTREAL",
    headline: "The web should make business easier. Not give you more to worry about.",
    sub: "A professional website and dependable support for your business. Tell us what’s getting in the way. We’ll help find the right solution.",
    cta: "Talk about my project",
    secondary: "Discover our approach",
    proof: ["Support from a real person", "Clear, upfront pricing", "You stay in control"],
    sectionLabel: "SIMPLE FROM START TO FINISH",
    sectionTitle: "Tell us what you need. We’ll take it from there.",
    steps: [
      ["01", "We start by listening", "Tell us about your business, the issue you’re facing or what you’d like to improve. No technical knowledge needed."],
      ["02", "We make the solution clear", "You get a proposal shaped around your needs, with clear steps, pricing and inclusions."],
      ["03", "We deliver and stay available", "You approve before launch. Afterwards, you know who to contact when your website needs to change or something goes wrong."]
    ],
    includedLabel: "THE ESSENTIALS, DONE RIGHT",
    includedTitle: "A useful website today. Support as your needs change.",
    features: [
      ["A tailored design", "A clear presentation built around your services and identity."],
      ["Mobile-friendly", "Easy to use on phones, tablets and computers."],
      ["Solid SEO foundations", "Structure, titles and useful information that help search engines understand your business."],
      ["Simple ways to reach you", "Call button, email and contact form based on your needs."],
      ["Hosting and upkeep", "Technical support to help keep your website in good shape."],
      ["English / French", "A bilingual experience for more customers across Greater Montreal."]
    ],
    priceLabel: "A CLEAR STARTING OFFER",
    priceTitle: "Clear support, with no unpleasant surprises.",
    price: "From $99",
    priceUnit: "/ month",
    priceNote: "We clarify what you need before quoting. You’ll know what’s included, what isn’t and what may cost extra.",
    priceCta: "Discuss my project",
    faqTitle: "You stay in control.",
    faq: [
      ["Will the website fit my business?", "Yes. The content and structure are based on the information you provide. You review and approve the website before it is published."],
      ["Do you guarantee a top Google ranking?", "No one can guarantee rankings. We build sound technical and content foundations, and can help track performance over time."],
      ["Can I request changes?", "Yes. Included updates and their frequency are clearly defined in your offer before we begin."]
    ],
    bottomTitle: "You have enough to manage. Let us make the web easier.",
    bottomSub: "Tell us what your business needs. We’ll reply clearly, without pressure or jargon.",
    bottomCta: "Start my project",
    footer: "Made for small businesses in Greater Montreal."
  }
};

export default function Home() {
  const [lang, setLang] = useState<"fr" | "en">("fr");
  const t = copy[lang];
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [business, setBusiness] = useState("");
  const [need, setNeed] = useState("new");
  const [website, setWebsite] = useState("");
  const [problem, setProblem] = useState("");
  const [contact, setContact] = useState("");
  const [diagnosis, setDiagnosis] = useState(false);

  const needLabels: Record<string, string> = lang === "fr"
    ? { new: "Créer un site web", improve: "Améliorer mon site actuel", visibility: "Améliorer ma visibilité en ligne", leads: "Recevoir plus de demandes de soumission", support: "Obtenir du soutien régulier" }
    : { new: "Build a website", improve: "Improve my current website", visibility: "Improve my online visibility", leads: "Get more quote requests", support: "Get ongoing support" };
  const recommendation = need === "new"
    ? (lang === "fr" ? "La première étape est de clarifier vos services, les secteurs desservis et la façon dont les clients peuvent vous joindre. Nous pourrons ensuite définir les pages et les fonctionnalités réellement utiles." : "The first step is to clarify your services, service areas and how customers should contact you. Then we can define the pages and features that are genuinely useful.")
    : need === "improve"
    ? (lang === "fr" ? "Il faut d’abord examiner votre site sur téléphone et ordinateur, vérifier les informations essentielles et tester le parcours de contact. Nous pourrons prioriser les améliorations selon leur impact." : "First, your website should be reviewed on mobile and desktop, key information checked, and the contact journey tested. Improvements can then be prioritized by impact.")
    : need === "visibility"
    ? (lang === "fr" ? "Il faut vérifier les pages, les titres, les informations locales et la cohérence de votre présence en ligne. Le référencement prend du temps : aucun classement ne peut être garanti." : "Pages, titles, local business information and consistency across your online presence should be reviewed. SEO takes time; rankings cannot be guaranteed.")
    : need === "leads"
    ? (lang === "fr" ? "Nous devrions examiner comment un visiteur comprend vos services, trouve vos coordonnées et demande une soumission. Un formulaire simple et des appels à l’action visibles peuvent aider." : "We should review how visitors understand your services, find your contact details and request a quote. A simple form and clear calls to action may help.")
    : (lang === "fr" ? "Nous pouvons définir un cadre de soutien avec les changements inclus, les délais de réponse et les demandes facturées séparément, afin que vous sachiez toujours à quoi vous attendre." : "We can define a support plan covering included updates, response times and separately billed work, so expectations stay clear.");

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
            <a className="nav-cta" href="#diagnostic">{t.cta}</a>
          </div>
        </nav>
      </header>

      <section className="hero container">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" />{t.eyebrow}</div>
          <h1>{t.headline}</h1>
          <p className="hero-sub">{t.sub}</p>
          <div className="hero-actions"><a className="button button-dark" href="#diagnostic">{t.cta} <span>↗</span></a><a className="text-link" href="#process">{t.secondary} <span>↓</span></a></div>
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
        <div className="price-card"><div className="price">{t.price}<small>{t.priceUnit}</small></div><p>{lang === "fr" ? "Une solution adaptée à la réalité de votre entreprise." : "A solution shaped around the reality of your business."}</p><a className="button button-dark" href="#diagnostic">{t.priceCta} <span>↗</span></a><small className="price-foot">{lang === "fr" ? "Devis confirmé avant tout engagement." : "Quote confirmed before any commitment."}</small></div>
      </div></section>

      <section className="faq section"><div className="container faq-layout"><h2>{t.faqTitle}</h2><div className="faq-list">{t.faq.map((f, i) => <div className="faq-item" key={f[0]}><button onClick={() => setOpenFaq(openFaq === i ? null : i)}><span>{f[0]}</span><b>{openFaq === i ? "−" : "+"}</b></button>{openFaq === i && <p>{f[1]}</p>}</div>)}</div></div></section>


      <section className="diagnostic section" id="diagnostic"><div className="container diagnostic-layout">
        <div className="diagnostic-intro"><div className="eyebrow">{lang === "fr" ? "COMMENÇONS PAR VOTRE BESOIN" : "START WITH WHAT YOU NEED"}</div>
          <h2>{lang === "fr" ? "Qu’est-ce qui vous complique la vie en ligne ?" : "What is making online business harder?"}</h2>
          <p>{lang === "fr" ? "Quelques détails suffisent pour préparer une première orientation. Pas de jargon, pas d’engagement." : "A few details are enough to prepare an initial direction. No jargon, no commitment."}</p>
          <div className="diagnostic-promise"><span>✓</span>{lang === "fr" ? "Vous expliquez la situation avec vos mots." : "Explain the situation in your own words."}</div>
          <div className="diagnostic-promise"><span>✓</span>{lang === "fr" ? "On distingue les vérifications utiles des suppositions." : "Useful checks are kept separate from assumptions."}</div>
          <div className="diagnostic-promise"><span>✓</span>{lang === "fr" ? "Aucun paiement avant une proposition approuvée." : "No payment before you approve a proposal."}</div>
        </div>
        <form className="diagnostic-form" onSubmit={(e) => { e.preventDefault(); setDiagnosis(true); }}>
          <label>{lang === "fr" ? "Quel type d’entreprise avez-vous ?" : "What kind of business do you run?"}
            <input required value={business} onChange={e => setBusiness(e.target.value)} placeholder={lang === "fr" ? "Ex. : plomberie, nettoyage, rénovation…" : "E.g. plumbing, cleaning, renovation…"} />
          </label>
          <label>{lang === "fr" ? "De quoi avez-vous besoin ?" : "What do you need help with?"}
            <select value={need} onChange={e => {setNeed(e.target.value);setDiagnosis(false);}}>
              <option value="new">{needLabels.new}</option><option value="improve">{needLabels.improve}</option><option value="visibility">{needLabels.visibility}</option><option value="leads">{needLabels.leads}</option><option value="support">{needLabels.support}</option>
            </select>
          </label>
          <label>{lang === "fr" ? "Votre site actuel (facultatif)" : "Your current website (optional)"}
            <input type="url" value={website} onChange={e => setWebsite(e.target.value)} placeholder="https://…" />
          </label>
          <label>{lang === "fr" ? "Qu’est-ce qui ne fonctionne pas ou que souhaitez-vous améliorer ?" : "What is not working, or what would you like to improve?"}
            <textarea required rows={4} value={problem} onChange={e => setProblem(e.target.value)} placeholder={lang === "fr" ? "Décrivez la situation simplement…" : "Describe the situation in your own words…"} />
          </label>
          <label>{lang === "fr" ? "Votre courriel" : "Your email"}
            <input required type="email" value={contact} onChange={e => setContact(e.target.value)} placeholder="vous@entreprise.ca" />
          </label>
          <button className="button button-dark diagnostic-submit" type="submit">{lang === "fr" ? "Voir ma première orientation" : "See my initial direction"} <span>↗</span></button>
          <p className="form-privacy">{lang === "fr" ? "Vos renseignements ne sont pas transmis ni enregistrés par cette démonstration. N’inscrivez aucune information confidentielle." : "This demo does not transmit or store your information. Do not enter confidential details."}</p>
          {diagnosis && <div className="diagnosis-result" role="status">
            <div className="eyebrow">{lang === "fr" ? "VOTRE PREMIÈRE ORIENTATION" : "YOUR INITIAL DIRECTION"}</div>
            <h3>{needLabels[need]}</h3><p>{recommendation}</p>
            <p className="result-note">{lang === "fr" ? "Cette orientation est préliminaire : aucun audit technique n’a encore été effectué." : "This is an initial direction only; no technical audit has been performed yet."}</p>
            <button type="button" className="copy-summary" onClick={() => navigator.clipboard?.writeText((lang === "fr" ? "Demande ClairWeb\\nEntreprise : " : "ClairWeb inquiry\\nBusiness: ") + business + "\\n" + needLabels[need] + "\\nSite : " + (website || "Non fourni") + "\\nBesoin : " + problem + "\\nCourriel : " + contact + "\\n\\n" + recommendation)}>{lang === "fr" ? "Copier le résumé de ma demande" : "Copy my request summary"} ↗</button>
          </div>}
        </form>
      </div></section>
\n      <section className="closing"><div className="container closing-inner"><div><div className="eyebrow">CLAIRWEB · GRAND MONTRÉAL</div><h2>{t.bottomTitle}</h2><p>{t.bottomSub}</p></div><a className="button button-light" href="#diagnostic">{t.bottomCta} <span>↗</span></a></div></section>
      <footer className="footer container"><a className="brand" href="#"><span className="brand-mark">c.</span><span>clair<span className="brand-light">web</span></span></a><p>{t.footer}</p><span>© {new Date().getFullYear()} ClairWeb</span></footer>
    </main>
  );
}
