import { c as createLucideIcon, j as jsxRuntimeExports } from "./index-D-wXii3x.js";
import { m as motion } from "./proxy-BnB-yIdL.js";
import { P as Package } from "./package-BGBEo2bd.js";
import { U as Users } from "./users-69qFb0zI.js";
import { C as Clock } from "./clock-C_Berngm.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6", key: "17hqa7" }],
  ["path", { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18", key: "lmptdp" }],
  ["path", { d: "M4 22h16", key: "57wxv0" }],
  ["path", { d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22", key: "1nw9bq" }],
  ["path", { d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22", key: "1np0yb" }],
  ["path", { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z", key: "u46fv3" }]
];
const Trophy = createLucideIcon("trophy", __iconNode);
const teamMembers = [
  {
    name: "Arjun Kapoor",
    role: "Founder & CEO",
    emoji: "🏏",
    bio: "Former Ranji cricketer with 15 years of experience in sports retail. Arjun founded CricketHero to bring professional-grade equipment to every player."
  },
  {
    name: "Priya Mehta",
    role: "Head of Operations",
    emoji: "💼",
    bio: "A cricket fanatic and operations expert, Priya ensures that every order reaches customers on time, every time."
  },
  {
    name: "Vikram Reddy",
    role: "Chief Curator",
    emoji: "⛑️",
    bio: "With a deep knowledge of cricket equipment, Vikram handpicks every product on the platform to ensure only the best gear makes the cut."
  }
];
const values = [
  {
    icon: "🏆",
    title: "Quality First",
    desc: "We source only authentic, tested equipment from the world's leading brands. No counterfeits, no compromises."
  },
  {
    icon: "🤝",
    title: "Player-Focused",
    desc: "Every product we sell is chosen with the player in mind — from grassroots cricket to professional leagues."
  },
  {
    icon: "🌍",
    title: "Community Driven",
    desc: "We believe cricket is more than a sport. We support local clubs, schools, and cricket academies across India."
  }
];
const stats = [
  { value: "500+", label: "Products", icon: Package },
  { value: "50,000+", label: "Happy Customers", icon: Users },
  { value: "100+", label: "Brands", icon: Trophy },
  { value: "10+", label: "Years of Trust", icon: Clock }
];
function AboutPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-cricket-header text-white py-16",
        "data-ocid": "about.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1200px] mx-auto px-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.p,
            {
              initial: { opacity: 0, y: 10 },
              animate: { opacity: 1, y: 0 },
              className: "text-cricket-green text-xs font-bold uppercase tracking-[3px] mb-3",
              children: "About Us"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.h1,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.1 },
              className: "text-4xl md:text-5xl font-display font-black uppercase mb-4",
              children: [
                "Our ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-cricket-green", children: "Story" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.p,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.2 },
              className: "text-white/70 max-w-2xl mx-auto text-sm leading-relaxed",
              children: "Born from a passion for cricket and a frustration with substandard gear, CricketHero was founded in 2014 with a simple mission: give every cricketer access to the equipment that professionals use."
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-[1200px] mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-12 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-2xl font-display font-bold uppercase mb-4", children: [
          "From the",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-cricket-green", children: "Cricket Ground" }),
          " to Your Doorstep"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed mb-4", children: "It started on a dusty cricket ground in Bengaluru in 2014. Arjun Kapoor, a former first-class cricketer, was coaching young players and noticed they were being held back by poor equipment. Expensive import fees and unreliable local retailers meant that quality gear was out of reach for most players." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed mb-4", children: "He partnered with leading manufacturers — MRF, SG, Kookaburra, GM, Gray-Nicolls and more — to source authentic equipment directly and pass the savings to players. What started as a small online store has grown into India's most trusted cricket equipment platform." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: "Today, CricketHero serves over 50,000 players across India, from school cricketers to international stars. Every product on our platform is verified, authentic, and backed by our 30-day return guarantee." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-cricket-green rounded-2xl p-10 text-white text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-8xl mb-4", children: "🏏" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-2xl font-display font-black uppercase mb-2", children: "Play Like a Champion" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-sm", children: "CricketHero — Where Champions Shop" })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-cricket-off-white py-12", "data-ocid": "about.panel", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-[1200px] mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-6", children: stats.map(({ value, label, icon: Icon }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { delay: i * 0.1 },
        className: "bg-card border border-cricket-border rounded-2xl p-6 text-center shadow-card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 28, className: "text-cricket-green mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl font-display font-black text-cricket-green", children: value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground font-semibold mt-1", children: label })
        ]
      },
      label
    )) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1200px] mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-2xl font-display font-bold uppercase text-center mb-10", children: [
        "Our ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-cricket-green", children: "Values" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: values.map(({ icon, title, desc }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.1 },
          className: "bg-card border border-cricket-border rounded-2xl p-6 text-center shadow-card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-5xl mb-4", children: icon }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-base uppercase tracking-wide mb-2", children: title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: desc })
          ]
        },
        title
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-cricket-off-white py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1200px] mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-2xl font-display font-bold uppercase text-center mb-10", children: [
        "Meet the ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-cricket-green", children: "Team" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: teamMembers.map(({ name, role, emoji, bio }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.1 },
          className: "bg-card border border-cricket-border rounded-2xl p-6 text-center shadow-card",
          "data-ocid": `team.item.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-6xl mb-4", children: emoji }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-base uppercase", children: name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-cricket-green text-xs font-bold uppercase tracking-wider mb-3", children: role }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: bio })
          ]
        },
        name
      )) })
    ] }) })
  ] });
}
export {
  AboutPage as default
};
