import { motion } from "framer-motion";
import { User } from "lucide-react";

interface Founder {
  name: string;
  role: string;
  bio: string;
  photoUrl?: string;
}

const FOUNDERS: Founder[] = [
  {
    name: "Miguel Koffi",
    role: "Co-fondateur & Lead Developer",
    bio: "Développeur Fullstack & Mobile avec une forte maîtrise de l'IA appliquée au développement et au pentest éthique pour concevoir des systèmes ultra-performants et nativement sécurisés à Abidjan.",
    photoUrl: "/founders/miguel-koffi.jpg",
  },
  {
    name: "Associé Codexa",
    role: "Co-fondateur & Stratégie / Produit",
    bio: "Présentation à venir — en attente de sa bio et de sa photo.",
    photoUrl: "",
  },
];

export function Founders() {
  return (
    <section id="founders" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-sm uppercase tracking-widest">
            L&apos;équipe dirigeante
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-4">
            Les Fondateurs
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Deux passionnés de technologie et de design unis pour bâtir des produits digitaux d&apos;exception.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {FOUNDERS.map((founder, index) => (
            <motion.div
              key={founder.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card/60 backdrop-blur-sm border border-white/10 rounded-2xl p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 hover:border-primary/40 transition-colors"
            >
              <div className="w-28 h-28 rounded-2xl bg-white/5 border border-white/10 flex-shrink-0 overflow-hidden flex items-center justify-center">
                {founder.photoUrl ? (
                  <img
                    src={founder.photoUrl}
                    alt={founder.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-12 h-12 text-muted-foreground" />
                )}
              </div>

              <div className="text-center sm:text-left">
                <h3 className="text-2xl font-bold text-white">{founder.name}</h3>
                <p className="text-primary font-mono text-sm mt-1 mb-3">
                  {founder.role}
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {founder.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
