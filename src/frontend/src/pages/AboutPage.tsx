import { Clock, Package, Trophy, Users } from "lucide-react";
import { motion } from "motion/react";

const teamMembers = [
  {
    name: "Arjun Kapoor",
    role: "Founder & CEO",
    emoji: "🏏",
    bio: "Former Ranji cricketer with 15 years of experience in sports retail. Arjun founded CricketHero to bring professional-grade equipment to every player.",
  },
  {
    name: "Priya Mehta",
    role: "Head of Operations",
    emoji: "💼",
    bio: "A cricket fanatic and operations expert, Priya ensures that every order reaches customers on time, every time.",
  },
  {
    name: "Vikram Reddy",
    role: "Chief Curator",
    emoji: "⛑️",
    bio: "With a deep knowledge of cricket equipment, Vikram handpicks every product on the platform to ensure only the best gear makes the cut.",
  },
];

const values = [
  {
    icon: "🏆",
    title: "Quality First",
    desc: "We source only authentic, tested equipment from the world's leading brands. No counterfeits, no compromises.",
  },
  {
    icon: "🤝",
    title: "Player-Focused",
    desc: "Every product we sell is chosen with the player in mind — from grassroots cricket to professional leagues.",
  },
  {
    icon: "🌍",
    title: "Community Driven",
    desc: "We believe cricket is more than a sport. We support local clubs, schools, and cricket academies across India.",
  },
];

const stats = [
  { value: "500+", label: "Products", icon: Package },
  { value: "50,000+", label: "Happy Customers", icon: Users },
  { value: "100+", label: "Brands", icon: Trophy },
  { value: "10+", label: "Years of Trust", icon: Clock },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section
        className="bg-cricket-header text-white py-16"
        data-ocid="about.section"
      >
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-cricket-green text-xs font-bold uppercase tracking-[3px] mb-3"
          >
            About Us
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-black uppercase mb-4"
          >
            Our <span className="text-cricket-green">Story</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 max-w-2xl mx-auto text-sm leading-relaxed"
          >
            Born from a passion for cricket and a frustration with substandard
            gear, CricketHero was founded in 2014 with a simple mission: give
            every cricketer access to the equipment that professionals use.
          </motion.p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl font-display font-bold uppercase mb-4">
                From the{" "}
                <span className="text-cricket-green">Cricket Ground</span> to
                Your Doorstep
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                It started on a dusty cricket ground in Bengaluru in 2014. Arjun
                Kapoor, a former first-class cricketer, was coaching young
                players and noticed they were being held back by poor equipment.
                Expensive import fees and unreliable local retailers meant that
                quality gear was out of reach for most players.
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                He partnered with leading manufacturers — MRF, SG, Kookaburra,
                GM, Gray-Nicolls and more — to source authentic equipment
                directly and pass the savings to players. What started as a
                small online store has grown into India's most trusted cricket
                equipment platform.
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Today, CricketHero serves over 50,000 players across India, from
                school cricketers to international stars. Every product on our
                platform is verified, authentic, and backed by our 30-day return
                guarantee.
              </p>
            </div>
            <div className="bg-cricket-green rounded-2xl p-10 text-white text-center">
              <div className="text-8xl mb-4">🏏</div>
              <h3 className="text-2xl font-display font-black uppercase mb-2">
                Play Like a Champion
              </h3>
              <p className="text-white/80 text-sm">
                CricketHero — Where Champions Shop
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-cricket-off-white py-12" data-ocid="about.panel">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map(({ value, label, icon: Icon }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-cricket-border rounded-2xl p-6 text-center shadow-card"
              >
                <Icon size={28} className="text-cricket-green mx-auto mb-3" />
                <div className="text-3xl font-display font-black text-cricket-green">
                  {value}
                </div>
                <div className="text-sm text-muted-foreground font-semibold mt-1">
                  {label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <h2 className="text-2xl font-display font-bold uppercase text-center mb-10">
            Our <span className="text-cricket-green">Values</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map(({ icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-cricket-border rounded-2xl p-6 text-center shadow-card"
              >
                <div className="text-5xl mb-4">{icon}</div>
                <h3 className="font-display font-bold text-base uppercase tracking-wide mb-2">
                  {title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-cricket-off-white py-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <h2 className="text-2xl font-display font-bold uppercase text-center mb-10">
            Meet the <span className="text-cricket-green">Team</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {teamMembers.map(({ name, role, emoji, bio }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-cricket-border rounded-2xl p-6 text-center shadow-card"
                data-ocid={`team.item.${i + 1}`}
              >
                <div className="text-6xl mb-4">{emoji}</div>
                <h3 className="font-display font-bold text-base uppercase">
                  {name}
                </h3>
                <p className="text-cricket-green text-xs font-bold uppercase tracking-wider mb-3">
                  {role}
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
