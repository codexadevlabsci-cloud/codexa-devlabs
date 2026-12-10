import { LegalLayout } from "./LegalLayout";

export default function CGU() {
  return (
    <LegalLayout title="Conditions Générales d'Utilisation (CGU)">
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">1. Objet</h2>
        <p>
          Les présentes Conditions Générales d&apos;Utilisation ont pour objet de
          définir les modalités d&apos;accès et d&apos;utilisation du site vitrine et
          des formulaires de prise de contact de <strong className="text-white">Codexa Devlabs</strong>.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">2. Accès au site</h2>
        <p>
          Le site est accessible gratuitement à tout utilisateur disposant d&apos;un
          accès à Internet. Codexa Devlabs se réserve le droit de suspendre,
          limiter ou interrompre l&apos;accès au site pour des opérations de
          maintenance ou de mise à jour.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">3. Demandes de devis et prestations</h2>
        <p>
          L&apos;envoi d&apos;une demande via le formulaire de contact ou le configurateur
          de projet ne constitue pas un engagement contractuel ferme. Toute
          prestation fait l&apos;objet d&apos;un devis détaillé et validé par les deux parties.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">4. Comportement de l&apos;utilisateur</h2>
        <p>
          L&apos;utilisateur s&apos;engage à ne pas utiliser le site à des fins illicites,
          à ne pas tenter de perturber son bon fonctionnement et à fournir des
          informations exactes lors de ses prises de contact.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">5. Modification des CGU</h2>
        <p>
          Codexa Devlabs se réserve le droit de modifier les présentes CGU à tout
          moment. Les conditions applicables sont celles en vigueur à la date de
          votre navigation.
        </p>
      </section>
    </LegalLayout>
  );
}
