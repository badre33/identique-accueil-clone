import { EditorialServicePage } from "@/components/editorial/EditorialServicePage";
import { serviceFaqs } from "@/data/serviceFaqs";
import { generateBreadcrumbSchema, generateFAQSchema, generateServiceSchema, generateWebPageSchema } from "@/utils/structuredData";

const schema = { "@context": "https://schema.org", "@graph": [
  generateServiceSchema("Media buying au Maroc : Meta Ads et Google Ads", "Reprise et pilotage de campagnes Meta Ads et Google Ads au Maroc. Audit des comptes, tests créatifs, suivi des conversions et reporting commercial.", "Sur devis"),
  generateWebPageSchema("Agence Meta Ads et Google Ads au Maroc | Link Agency", "Reprise et pilotage de campagnes Meta Ads et Google Ads au Maroc. Audit des comptes, tests créatifs, suivi des conversions et reporting commercial.", "https://linkagency.ma/publicite-en-ligne"),
  generateBreadcrumbSchema([{ name: "Accueil", url: "https://linkagency.ma/" }, { name: "Publicité en ligne", url: "https://linkagency.ma/publicite-en-ligne" }]),
  generateFAQSchema(serviceFaqs["publicite-en-ligne"]),
] };

const PubliciteEnLigne = () => <EditorialServicePage
  seo={{ title: "Agence Meta Ads et Google Ads au Maroc | Link Agency", description: "Reprise et pilotage de campagnes Meta Ads et Google Ads au Maroc. Audit des comptes, tests créatifs, suivi des conversions et reporting commercial.", url: "https://linkagency.ma/publicite-en-ligne", structuredData: schema }}
  hero={{ index: "17 / EXPERTISE", eyebrow: "Publicité en ligne", title: <>Media buying au Maroc<br /><span className="link-cover__outline">Meta Ads et Google Ads</span></>, description: "Link Agency reprend, lance et pilote vos campagnes Meta Ads et Google Ads au Maroc. Chaque mission commence par le cadrage de vos objectifs, l’audit du compte et la vérification du suivi des ventes ou des demandes.", dossierLabel: "Pilotage des campagnes", dossierTitle: "Des décisions fondées sur les résultats", dossierBody: "Badreddine Harkaoui pilote les décisions de budget et les tests de campagne, avec un reporting centré sur les ventes et les demandes qualifiées.", accent: "violet", primaryLabel: "Demander un audit de campagnes" }}
  pillarsTitle={<>Les bons canaux.<br />Les bons messages.</>}
  pillarsBody="Les plateformes sont choisies selon vos clients, pas selon les habitudes. Votre budget média reste le vôtre : il est payé directement aux plateformes, sans commission."
  pillars={[
    { title: "Meta Ads", description: "Reprise du compte, vérification du suivi des conversions et plan de tests des créations sur Facebook et Instagram. Selon le mandat, campagnes de génération de demandes ou de ventes à partir du catalogue." },
    { title: "Google Ads", description: "Campagnes Search structurées autour des intentions d’achat, suivi des termes de recherche, ajout de mots-clés à exclure et contrôle des conversions. Pour un catalogue e-commerce, le choix de Shopping ou de Performance Max dépend du produit, de la qualité du flux et des données disponibles." },
    { title: "TikTok Ads", description: "Des vidéos courtes et natives pour toucher une large audience jeune, partout au Maroc." },
    { title: "Créations publicitaires", description: "Visuels, vidéos et accroches en darija, en français ou en arabe, produits par l’agence et testés en continu." },
  ]}
  processTitle="Auditer, installer, lancer, optimiser."
  processBody="Une méthode simple, appliquée chaque semaine."
  process={[
    { title: "Auditer", description: "Cadrer les objectifs commerciaux et examiner le compte, les campagnes existantes, les créations et la fiabilité du suivi des conversions." },
    { title: "Installer", description: "Configurer le pixel Meta, l’API Conversions, Google Analytics et le suivi des achats ou des demandes." },
    { title: "Lancer", description: "Créer les campagnes, les audiences et les publicités, avec plusieurs créations à tester dès le départ." },
    { title: "Optimiser", description: "Examiner chaque semaine les coûts, les ventes et les demandes mesurées, puis ajuster les budgets et les créations selon les résultats." },
  ]}
  useCasesTitle="Quand la publicité doit rapporter."
  useCases={["Une boutique en ligne veut augmenter ses ventes", "Des campagnes tournent sans savoir ce qu’elles rapportent", "Les boosts Instagram coûtent mais n’apportent pas de demandes", "Une marque lance un produit ou une offre au Maroc", "Une marque veut se faire connaître auprès d’un public jeune"]}
  localTitle="Des campagnes pensées pour le marché marocain."
  localBody="Ciblage par ville et par région, créations en darija et en français, paiement à la livraison, commandes par WhatsApp : les campagnes sont construites autour des habitudes d’achat au Maroc."
  faqs={serviceFaqs["publicite-en-ligne"]}
  cta={{ title: "Où gagner en efficacité sur vos campagnes ?", body: "L’audit identifie les points à corriger dans vos comptes publicitaires et votre suivi des conversions, puis les tests à lancer en priorité.", label: "Demander un audit de campagnes" }}
/>;

export default PubliciteEnLigne;
