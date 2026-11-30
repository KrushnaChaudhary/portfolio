import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Bot, Clapperboard, Gauge, Layers, Rocket, Timer } from "lucide-react";

const POINTS = [
  {
    icon: Rocket,
    title: "Idea to launch, owned end to end",
    body: "I take a game from 0 to 100: core gameplay, UI, sound, tools and release. I have shipped multiple games in the same sprint and hit the target metrics.",
    to: "/#career",
    cta: "Career",
  },
  {
    icon: Timer,
    title: "Playable builds in days",
    body: "Animal Park began as a same-day prototype and went on to ship on Google Play. I cut scope to the core loop first, then add meta once it is fun.",
    to: "/ai/animal-park",
    cta: "Animal Park",
  },
  {
    icon: Bot,
    title: "AI-native, with gates",
    body: "Claude Code, Cursor and Codex are my daily tools. My agent skills ship nothing until it passes a lint gate and a browser play-through.",
    to: "/ai/h5-game-builder",
    cta: "H5 Game Builder",
  },
  {
    icon: Layers,
    title: "Every prototype starts from a working base",
    body: "A shared framework gives each new game its flow, settings, level editor, ads and analytics hooks, and plug-in meta systems.",
    to: "/ai/h5-prototype-framework",
    cta: "The framework",
  },
  {
    icon: Clapperboard,
    title: "UA creatives and playable ads",
    body: "Ad Studio finds a proven ad on Sensor Tower, records a frame-exact match from the real game, then turns it into a playable ad in under 10 minutes.",
    to: "/ai/ad-studio",
    cta: "Ad Studio",
  },
  {
    icon: Gauge,
    title: "Fast on low-end phones",
    body: "I built a profiling tool that sorts each phone into a low, mid or high quality tier and steps down automatically if frames run slow.",
    to: "/ai/device-tiers",
    cta: "Device Tiers",
  },
];

const WhatIBring = () => (
  <section className="relative py-20">
    <div className="container px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
        className="mb-10 max-w-2xl"
      >
        <p className="text-primary font-display text-xs tracking-[0.3em] uppercase mb-3">How I work</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
          What I bring to a small game team
        </h2>
        <p className="text-muted-foreground">Six things I already do, each linked to the work that shows it.</p>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {POINTS.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: i * 0.05 }}
          >
            <Link
              to={p.to}
              className="group panel h-full p-5 flex flex-col hover:border-border-strong hover:shadow-e3 transition-[box-shadow,border-color] duration-300"
            >
              <div className="inline-flex self-start p-2.5 rounded-xl bg-primary/10 text-primary mb-4">
                <p.icon className="w-5 h-5" aria-hidden />
              </div>
              <h3 className="font-display text-base font-semibold text-foreground mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{p.body}</p>
              <span className="mt-auto inline-flex items-center gap-1 text-xs font-display tracking-wider uppercase text-primary">
                {p.cta} <ArrowUpRight className="w-3.5 h-3.5" aria-hidden />
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhatIBring;
