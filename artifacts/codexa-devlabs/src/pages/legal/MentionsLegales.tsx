import { LegalLayout } from "./LegalLayout";

export default function MentionsLegales() {
  return (
    <LegalLayout title="Mentions Légales">
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">1. Éditeur du site</h2>
        <p>
          Le site <strong className="text-white">Codexa Devlabs</strong> est édité par{" "}
          <strong className="text-white">Codexa Devlabs</strong>, agence de développement
          web, mobile et solutions digitales basée en Côte d&apos;Ivoire.
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Email : CodexaDevlabsCI-MJ@gmail.com</li>
          <li>Téléphone : +225 05 07 33 37 33</li>
          <li>GitHub : github.com/DARK19SMITH</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">2. Hébergement</h2>
        <p>
          Le site et ses services sont hébergés sur <strong className="text-white">Vercel Inc.</strong>{" "}
          (340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis) et les données sont
          stockées via <strong className="text-white">Supabase</strong>.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">3. Propriété intellectuelle</h2>
        <p>
          L&apos;ensemble des contenus présents sur ce site (textes, visuels, logos,
          code source, maquettes et réalisations) est la propriété exclusive de
          Codexa Devlabs ou de ses partenaires. Toute reproduction, distribution ou
          utilisation sans autorisation préalable est strictement interdite.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">4. Responsabilité</h2>
        <p>
          Codexa Devlabs s&apos;efforce d&apos;assurer l&apos;exactitude des informations
          diffusées sur ce site, mais ne saurait être tenu responsable d&apos;éventuelles
          erreurs, omissions ou interruptions temporaires de service.
        </p>
      </section>
    </LegalLayout>
  );
}
