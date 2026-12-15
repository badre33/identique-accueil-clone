import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { FloatingContactWidget } from "@/components/FloatingContactWidget";
import { SEOHead } from "@/components/SEOHead";
import {
  EditorialFAQ,
  EditorialFinalCTA,
  EditorialPageHero,
  EditorialSectionIntro,
} from "@/components/editorial/EditorialPage";
import { generateBreadcrumbSchema, generateServiceSchema, generateWebPageSchema } from "@/utils/structuredData";

const path = "/agence-seo-maroc";
const url = `https://linkagency.ma${path}`;
const title = "Agence SEO au Maroc – Audit et référencement naturel | Link Agency";
const description = "Audit SEO, référencement local et optimisation de vos pages au Maroc. Link Agency priorise les corrections et mesure les demandes issues du référencement.";
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    generateServiceSchema("Audit SEO et référencement naturel au Maroc", description, "Sur devis"),
    generateWebPageSchema(title, description, url),
    generateBreadcrumbSchema([
      { name: "Accueil", url: "https://linkagency.ma/" },
      { name: "Agence SEO au Maroc", url },
    ]),
  ],
};

const work = [
  {
    title: "Audit technique et indexation",
    description: "Vérifier les pages que Google peut explorer et indexer, les redirections, les adresses canoniques, le sitemap et les liens internes. Vous recevez une liste de corrections priorisées, avec les pages concernées et les contrôles à faire après intervention.",
  },
  {
    title: "Mots-clés et pages de service",
    description: "Relever les formulations utilisées pour trouver vos prestations, les pages qui ressortent et les concurrents visibles. Chaque requête prioritaire est associée à une page à améliorer ou à créer.",
  },
  {
    title: "Référencement local et fiche Google",
    description: "Mesurer la visibilité du site et de la fiche Google Business Profile sur les zones ciblées. Vérifier les catégories, les services affichés, les informations de l’établissement et le parcours vers le contact.",
  },
  {
    title: "Suivi des demandes issues du SEO",
    description: "Lire les requêtes et les pages dans Search Console, puis suivre les prises de contact dans Analytics et, lorsqu’il est en place, votre CRM. Le suivi distingue une demande reçue d’un clic vers WhatsApp ou vers le téléphone.",
  },
];

const process = [
  { title: "Cadrer", description: "Choisir les offres à développer, les marchés visés et les actions de contact à mesurer." },
  { title: "Mesurer le point de départ", description: "Relever l’indexation, les rangs, les pages affichées et les concurrents sur les requêtes prioritaires." },
  { title: "Mettre en œuvre", description: "Corriger les problèmes prioritaires, retravailler les contenus et les liens, puis vérifier les pages modifiées." },
  { title: "Suivre", description: "Comparer des périodes et des marchés équivalents, identifier les pages qui progressent et examiner les demandes attribuables au référencement." },
];

const faqs = [
  {
    question: "Pouvez-vous intervenir sur un site déjà en ligne ?",
    answer: "Oui. Le diagnostic part des pages existantes et de leur visibilité. Il distingue les corrections réalisables sur le site actuel des pages qui demandent un travail plus approfondi.",
  },
  {
    question: "Travaillez-vous au niveau national ou par ville ?",
    answer: "Une offre nationale se mesure au niveau du Maroc. Pour les prestations locales, le suivi peut être affiné par ville, notamment à Casablanca, Rabat et Marrakech. Les recherches peuvent être étudiées en français, en arabe, en darija ou en anglais selon le public.",
  },
  {
    question: "Comment savoir si le référencement apporte des clients ?",
    answer: "Nous suivons les clics vers les pages d’offre. Lorsque les formulaires et le CRM permettent de rapprocher visite et prise de contact, nous regardons aussi les demandes reçues et celles qui correspondent à vos critères commerciaux.",
  },
];

const AgenceSeoMaroc = () => (
  <div className="min-h-screen bg-[#f4f1eb] pt-16 text-[#0a0a0a] sm:pt-20">
    <SEOHead title={title} description={description} url={url} structuredData={schema} type="service" />
    <Header />
    <main className="link-editorial">
      <EditorialPageHero
        index=""
        eyebrow="Référencement naturel"
        title="Agence SEO au Maroc"
        description="Rendez vos services visibles quand vos prospects les recherchent. Depuis Casablanca, Badreddine Harkaoui pilote le diagnostic, les corrections prioritaires et le suivi des résultats."
        dossierLabel="Audit et accompagnement"
        dossierTitle="Des recherches aux demandes qualifiées"
        dossierBody="La mission part de vos services, de vos marchés et des demandes que vous voulez recevoir."
        accent="sage"
        primaryLabel="Demander un audit SEO"
        primaryTo="/contact"
      />

      <section className="editorial-section bg-[#d8cec1]">
        <div className="editorial-shell">
          <EditorialSectionIntro eyebrow="Les livrables" title="Ce que couvre l’accompagnement SEO" />
          <ul className="mt-12 grid border-l border-t border-black/20 sm:grid-cols-2 lg:grid-cols-4">
            {work.map(({ title, description }) => (
              <li key={title} className="border-b border-r border-black/20 p-7">
                <h3 className="text-xl font-medium tracking-tight">{title}</h3>
                <p className="mt-5 text-sm leading-7 text-black/65">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="editorial-section bg-[#0a0a0a] text-white">
        <div className="editorial-shell">
          <EditorialSectionIntro light eyebrow="Méthode" title="Du diagnostic aux corrections" />
          <ol className="mt-12 border-t border-white/20">
            {process.map(({ title, description }) => (
              <li key={title} className="grid gap-3 border-b border-white/20 py-6 sm:grid-cols-[240px_1fr]">
                <h3 className="text-xl font-medium tracking-tight">{title}</h3>
                <p className="max-w-2xl text-sm leading-7 text-white/70">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="editorial-section bg-[#bfd0c8]">
        <div className="editorial-shell">
          <EditorialSectionIntro
            eyebrow="Exemple de démarche"
            title="Comment Link Agency suit sa propre visibilité"
            body="Sur son site, Link Agency a établi un point de départ requête par requête. Chaque relevé conserve la page affichée, le rang observé et les concurrents visibles. L’agence a relié Search Console à Analytics pour consulter les données de visibilité dans le même environnement que le trafic du site."
          />
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
            <Link to="/blog/seo-local-maroc-casablanca-rabat-marrakech-2025" className="underline underline-offset-4">Lire le guide du référencement local au Maroc</Link>
            <Link to="/analytics" className="underline underline-offset-4">Découvrir l’accompagnement Analytics</Link>
          </div>
        </div>
      </section>

      <section className="editorial-section bg-[#f4f1eb]">
        <div className="editorial-shell grid gap-10 lg:grid-cols-[260px_1fr]">
          <h2 className="editorial-eyebrow text-black/55">Questions fréquentes</h2>
          <EditorialFAQ items={faqs} />
        </div>
      </section>

      <EditorialFinalCTA
        title="Faites le point sur votre visibilité Google"
        body="Indiquez vos services prioritaires et les marchés que vous visez. Le premier échange permet de cadrer l’audit et les corrections à examiner."
        label="Demander un audit SEO"
        accent="lime"
      />
    </main>
    <Footer />
    <FloatingContactWidget />
  </div>
);

export default AgenceSeoMaroc;
