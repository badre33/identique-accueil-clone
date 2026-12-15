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

const url = "https://linkagency.ma/adaptation-marque-internationale-maroc";
const title = "Adaptation de marques internationales au Maroc | Link Agency";
const description =
  "Link Agency adapte votre marque internationale au marché marocain. Positionnement, contenus en français, arabe et darija, campagnes et pilotage local.";

const work = [
  {
    title: "Diagnostic du marché et de la marque",
    description: "Lecture des publics, des concurrents et des usages. Définition des éléments de marque à conserver et des adaptations utiles.",
  },
  {
    title: "Messages et direction créative",
    description: "Adaptation des accroches, des exemples, du registre, des formats et de la direction éditoriale. Selon les publics, le travail peut se faire en français, en arabe, en darija ou en anglais.",
  },
  {
    title: "Déploiement de la marque",
    description: "Cadrage des pages Web et des contenus sociaux, préparation des campagnes et coordination des partenaires mobilisés pour la mission.",
  },
  {
    title: "Pilotage et mesure",
    description: "Alignement avec le siège et l’équipe locale, mise en place du circuit de validation, puis suivi des signaux utiles au mandat, comme les recherches, les visites des pages ou les demandes reçues.",
  },
];

const situations = [
  "Votre siège prépare le lancement de la marque au Maroc et doit cadrer son expression locale.",
  "Votre filiale ou votre distributeur communique déjà, mais les supports internationaux demandent une adaptation plus fine.",
  "Vous préparez une campagne, un lancement ou une nouvelle offre et devez aligner le siège, les interlocuteurs locaux et les prestataires.",
];

const faqs = [
  {
    question: "Pouvez-vous travailler avec notre siège et notre équipe locale ?",
    answer: "Oui. Le cadrage fixe les points de validation, les livrables et le rôle de chacun. Le pilotage reste assuré par Badreddine Harkaoui.",
  },
  {
    question: "Intervenez-vous sur une marque déjà présente au Maroc ?",
    answer: "Oui. Le mandat peut porter sur un repositionnement local, une nouvelle campagne, la refonte des contenus ou la reprise de la communication existante.",
  },
  {
    question: "Pouvez-vous accompagner la mise en œuvre ?",
    answer: "Oui. Selon le mandat, Link Agency peut piloter le cadrage seul ou coordonner aussi les contenus, les campagnes, les pages et leur mesure.",
  },
];

const AdaptationMarqueMaroc = () => (
  <div className="min-h-screen bg-[#f4f1eb] pt-16 text-[#0a0a0a] sm:pt-20">
    <SEOHead title={title} description={description} url={url} type="service" />
    <Header />
    <main className="link-editorial">
      <EditorialPageHero
        index=""
        eyebrow="Adaptation de marque"
        title="Adapter votre marque au marché marocain"
        description="Link Agency accompagne les marques internationales et leurs équipes au Maroc dans l’adaptation de leur positionnement, de leurs contenus et de leurs campagnes. Badreddine Harkaoui pilote le mandat depuis Casablanca, du cadrage avec le siège aux premières prises de parole locales."
        dossierLabel="Siège et équipe locale"
        dossierTitle="Du cadrage au déploiement."
        dossierBody="Positionnement, direction créative, contenus et campagnes adaptés au marché marocain."
        primaryLabel="Parler de votre projet au Maroc"
        primaryTo="/contact"
      />

      <section className="editorial-section bg-[#f4f1eb]">
        <div className="editorial-shell">
          <EditorialSectionIntro
            eyebrow="Les décisions de marque"
            title="Qu’est-ce qui doit évoluer pour le Maroc ?"
            body="Une marque peut être connue ailleurs et encore mal comprise au Maroc. Son message, ses usages produits et le ton de ses campagnes doivent parfois évoluer pour trouver leur place. Le travail commence par les décisions qui engagent la marque : ce que le siège souhaite préserver, ce que l’équipe locale peut adapter et ce que le public doit comprendre pour agir."
          />
          <p className="mt-8 max-w-3xl text-base leading-8 text-black/65">Nous traduisons ces décisions en messages, en contenus et en usages concrets. Une campagne peut garder sa direction visuelle internationale et gagner en pertinence grâce à des situations marocaines, à un ton plus naturel ou à un canal mieux choisi.</p>
        </div>
      </section>

      <section className="editorial-section bg-[#d8cec1]">
        <div className="editorial-shell">
          <EditorialSectionIntro eyebrow="Les livrables" title="Ce que nous pouvons prendre en charge" />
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
          <EditorialSectionIntro
            light
            eyebrow="Référence"
            title="Un exemple de travail au Maroc"
            body="Pour une marque internationale lifestyle, Link Agency a adapté la ligne éditoriale et la direction créative au marché marocain. Le mandat a porté sur des contenus en darija, en arabe et en anglais, des références culturelles locales, des formats sociaux et la coordination de leur diffusion. L’identité de la marque est restée reconnaissable dans les contenus produits pour le Maroc."
          />
        </div>
      </section>

      <section className="editorial-section bg-[#bfd0c8]">
        <div className="editorial-shell">
          <EditorialSectionIntro eyebrow="Votre situation" title="À quel moment faire appel à Link Agency ?" />
          <ul className="mt-10 border-t border-black/20">
            {situations.map((item) => <li key={item} className="border-b border-black/20 py-5 leading-7">{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="editorial-section bg-[#f4f1eb]">
        <div className="editorial-shell grid gap-10 lg:grid-cols-[260px_1fr]">
          <h2 className="editorial-eyebrow text-black/55">Questions fréquentes</h2>
          <div>
            <EditorialFAQ items={faqs} />
            <Link to="/blog/adapter-marque-internationale-maroc" className="mt-8 inline-block underline underline-offset-4">
              Lire le guide d’adaptation de marque au Maroc
            </Link>
          </div>
        </div>
      </section>

      <EditorialFinalCTA
        title="Parlons de votre projet au Maroc."
        body="Présentez votre marque, le marché que vous visez et ce que vous souhaitez adapter."
        label="Échanger avec Badreddine Harkaoui"
        to="/contact"
      />
    </main>
    <Footer />
    <FloatingContactWidget />
  </div>
);

export default AdaptationMarqueMaroc;
