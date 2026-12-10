import { LegalLayout } from "./LegalLayout";

export default function Confidentialite() {
  return (
    <LegalLayout title="Politique de Confidentialité">
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">1. Collecte des données</h2>
        <p>
          Lorsque vous utilisez notre formulaire de contact ou de demande de projet,
          nous collectons uniquement les informations que vous choisissez de nous
          transmettre : nom, adresse email, numéro de téléphone et description de
          votre projet.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">2. Utilisation des données</h2>
        <p>
          Vos données sont utilisées exclusivement pour répondre à vos demandes,
          établir des devis et assurer le suivi de nos échanges commerciaux. Elles
          ne sont jamais vendues, louées ou cédées à des tiers.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">3. Statistiques de visite</h2>
        <p>
          Nous enregistrons un compteur anonyme de visites quotidiennes afin de
          mesurer la fréquentation globale du site, sans aucun suivi individuel ni
          cookie publicitaire.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">4. Conservation &amp; Vos droits</h2>
        <p>
          Vous pouvez à tout moment demander l&apos;accès, la rectification ou la
          suppression de vos données personnelles en nous écrivant à{" "}
          <a
            href="mailto:CodexaDevlabsCI-MJ@gmail.com"
            className="text-primary hover:underline"
          >
            CodexaDevlabsCI-MJ@gmail.com
          </a>
          .
        </p>
      </section>
    </LegalLayout>
  );
}
