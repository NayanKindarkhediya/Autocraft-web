import { useState, useEffect, useId } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValue,
  useTransform,
} from "framer-motion";
import "./styles.css";
import { CONFIG, PROJECTS } from "./data.js";

const EASE = [0.22, 1, 0.36, 1];
const ICONS = {
  monitor: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </>
  ),
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  cart: (
    <>
      <circle cx="9" cy="20" r="1.5" />
      <circle cx="18" cy="20" r="1.5" />
      <path d="M2 3h3l3 12h10l3-9H6" />
    </>
  ),
  refresh: (
    <path d="M21 12a9 9 0 0 1-15 6.7L3 16M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M3 21v-5h5" />
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-5-5" />
    </>
  ),
  wrench: <path d="M14.7 6.3a4 4 0 0 0 5 5L21 13l-8 8-4-4 8-8zM3 21l4-4" />,
  phone: (
    <>
      <rect x="7" y="2" width="10" height="20" rx="2" />
      <path d="M11 18h2" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  pen: <path d="M4 20l4-1 11-11-3-3L5 16z" />,
  code: <path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14" />,
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12l3 3 5-6" />
    </>
  ),
  rocket: (
    <>
      <path d="M5 15c-1 2-1 5-1 5s3 0 5-1M14 4c4 0 6 2 6 6-3 5-6 7-9 8l-5-5c1-3 3-6 8-9z" />
      <circle cx="14.5" cy="9.5" r="1.5" />
    </>
  ),
  pin: (
    <>
      <path d="M12 22s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 7 9-7" />
    </>
  ),
};
const Icon = ({ n }) => (
  <span className="ic">
    <svg viewBox="0 0 24 24">{ICONS[n]}</svg>
  </span>
);

const SERVICES = [
  [
    "monitor",
    "Business website",
    "A professional site with services, photos, location and enquiry form.",
  ],
  [
    "bolt",
    "Landing page",
    "One focused page for an offer, event or ad campaign.",
  ],
  [
    "cart",
    "Online store",
    "Products, cart and payments so customers can buy from home.",
  ],
  [
    "refresh",
    "Website redesign",
    "Old site slow or outdated? We rebuild it modern and fast.",
  ],
  [
    "search",
    "SEO setup",
    "Be found on Google when people search for your service.",
  ],
  [
    "wrench",
    "Care & support",
    "Updates, fixes and small changes after launch.",
  ],
];
const FEATURES = [
  ["bolt", "Fast loading", "Quick on any network"],
  ["phone", "Mobile-first", "Perfect on every phone"],
  ["search", "SEO-ready", "Built to be found"],
  ["shield", "Secure", "Safe and reliable"],
  ["chat", "Real support", "Talk to a person"],
];
const STEPS = [
  ["chat", "Talk", "You share your business and goals."],
  ["pen", "Design", "We send a layout for approval."],
  ["code", "Build", "We code it, fast on every phone."],
  ["check", "Test", "Every page, form and button checked."],
  ["rocket", "Launch", "Your site goes live and we stay for support."],
];
const FAQ = [
  [
    "How long does a website take?",
    "A simple business website takes 5 to 10 days after we receive your content.",
  ],
  [
    "Do you help with domain and hosting?",
    "Yes. We help you choose and set up both, and you keep full ownership.",
  ],
  [
    "Will it work on mobile?",
    "Yes. Every site is designed for phones first, then checked on tablets and computers.",
  ],
  [
    "Can you update the site later?",
    "Yes. We offer small edits and monthly care plans.",
  ],
];
const TECH = [
  "React",
  "JavaScript",
  "WordPress",
  "Figma",
  "Node.js",
  "SEO",
  "Tailwind",
  "Shopify",
  "UI Design",
  "Next.js",
];

function Shot({ c, t, v }) {
  const g = "g" + useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 800 500" fontFamily="Outfit, Trebuchet MS, sans-serif">
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c} />
          <stop offset="1" stopColor="#0a1020" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="#0B1019" />
      <rect width="800" height="38" fill="#141B29" />
      <circle cx="22" cy="19" r="5" fill="#ff5f57" />
      <circle cx="40" cy="19" r="5" fill="#febc2e" />
      <circle cx="58" cy="19" r="5" fill="#28c840" />
      <rect x="170" y="10" width="420" height="18" rx="9" fill="#0B1019" />
      <rect y="38" width="800" height="256" fill={`url(#${g})`} />
      <rect
        x="48"
        y="62"
        width="60"
        height="8"
        rx="4"
        fill="#fff"
        opacity=".8"
      />
      <rect
        x="560"
        y="62"
        width="40"
        height="8"
        rx="4"
        fill="#fff"
        opacity=".5"
      />
      <rect
        x="620"
        y="62"
        width="40"
        height="8"
        rx="4"
        fill="#fff"
        opacity=".5"
      />
      <rect x="680" y="56" width="72" height="20" rx="10" fill="#fff" />
      {v ? (
        <>
          <circle cx="640" cy="170" r="96" fill="#fff" opacity=".16" />
          <circle cx="700" cy="130" r="44" fill="#fff" opacity=".22" />
        </>
      ) : (
        <>
          <rect
            x="520"
            y="70"
            width="230"
            height="170"
            rx="16"
            fill="#fff"
            opacity=".18"
          />
          <rect
            x="544"
            y="94"
            width="120"
            height="14"
            rx="7"
            fill="#fff"
            opacity=".7"
          />
          <rect
            x="544"
            y="122"
            width="182"
            height="10"
            rx="5"
            fill="#fff"
            opacity=".4"
          />
          <rect
            x="544"
            y="144"
            width="150"
            height="10"
            rx="5"
            fill="#fff"
            opacity=".4"
          />
        </>
      )}
      <text x="48" y="156" fontSize="44" fontWeight="800" fill="#fff">
        {t}
      </text>
      <rect
        x="48"
        y="178"
        width="300"
        height="10"
        rx="5"
        fill="#fff"
        opacity=".6"
      />
      <rect
        x="48"
        y="198"
        width="230"
        height="10"
        rx="5"
        fill="#fff"
        opacity=".4"
      />
      <rect x="48" y="232" width="130" height="38" rx="19" fill="#fff" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect
            x={48 + i * 236}
            y="318"
            width="216"
            height="150"
            rx="14"
            fill="#161F30"
          />
          <rect
            x={64 + i * 236}
            y="334"
            width="188"
            height="64"
            rx="8"
            fill={c}
            opacity={0.9 - i * 0.2}
          />
          <rect
            x={64 + i * 236}
            y="414"
            width="120"
            height="10"
            rx="5"
            fill="#fff"
            opacity=".7"
          />
          <rect
            x={64 + i * 236}
            y="434"
            width="80"
            height="8"
            rx="4"
            fill="#fff"
            opacity=".3"
          />
        </g>
      ))}
    </svg>
  );
}

const Cover = ({ x, i = 0 }) =>
  x.img ? (
    <img
      className="shotimg"
      src={x.img[i]}
      alt={`${x.n} screenshot ${i + 1}`}
      loading="lazy"
    />
  ) : (
    <Shot c={x.c} t={x.t} v={x.v} />
  );

const Reveal = ({ children, d = 0, y = 40, className }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-70px" }}
    transition={{ duration: 0.7, delay: d, ease: EASE }}
  >
    {children}
  </motion.div>
);

function Preloader({ done }) {
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="pre"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <motion.img
            src="/logo.webp"
            alt=""
            initial={{ scale: 0.6, opacity: 0, rotate: -90 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
          />
          <motion.div
            className="bar"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Cursor() {
  const x = useMotionValue(-300),
    y = useMotionValue(-300);
  useEffect(() => {
    const m = (e) => {
      x.set(e.clientX - 160);
      y.set(e.clientY - 160);
    };
    window.addEventListener("mousemove", m);
    return () => window.removeEventListener("mousemove", m);
  }, [x, y]);
  return <motion.div className="glow" style={{ x, y }} />;
}

function Hero({ go }) {
  const mx = useMotionValue(0),
    my = useMotionValue(0);
  const x1 = useTransform(mx, [-0.5, 0.5], [-26, 26]),
    y1 = useTransform(my, [-0.5, 0.5], [-18, 18]);
  const x2 = useTransform(mx, [-0.5, 0.5], [34, -34]),
    y2 = useTransform(my, [-0.5, 0.5], [24, -24]);
  const onMove = (e) => {
    mx.set(e.clientX / window.innerWidth - 0.5);
    my.set(e.clientY / window.innerHeight - 0.5);
  };
  const words = "Websites that make your business look".split(" ");
  const b = go ? 0.1 : 99;
  return (
    <header className="hero" id="top" onMouseMove={onMove}>
      <motion.div
        className="orb"
        animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 7, repeat: Infinity }}
      />
      <div className="w hg">
        <div>
          <motion.div
            className="pill"
            initial={{ opacity: 0, y: 20 }}
            animate={go && { opacity: 1, y: 0 }}
            transition={{ delay: b }}
          >
            <i />
            Taking new projects in Surat & across India
          </motion.div>
          <h1>
            {words.map((w, i) => (
              <span className="mask" key={i}>
                <motion.span
                  initial={{ y: "115%" }}
                  animate={go && { y: 0 }}
                  transition={{
                    delay: b + 0.1 + i * 0.08,
                    duration: 0.8,
                    ease: EASE,
                  }}
                >
                  {w}&nbsp;
                </motion.span>
              </span>
            ))}
            <span className="mask">
              <motion.em
                initial={{ y: "115%" }}
                animate={go && { y: 0 }}
                transition={{ delay: b + 0.8, duration: 0.8, ease: EASE }}
              >
                premium.
              </motion.em>
            </span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={go && { opacity: 1, y: 0 }}
            transition={{ delay: b + 0.9 }}
          >
            We design and build fast, mobile-first websites that earn trust and
            bring in enquiries. One team, clear steps, no confusing tech talk.
          </motion.p>
          <motion.div
            className="row"
            initial={{ opacity: 0, y: 20 }}
            animate={go && { opacity: 1, y: 0 }}
            transition={{ delay: b + 1.05 }}
          >
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="btn"
              href="#contact"
            >
              Get a free quote
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="btn g"
              href="#work"
            >
              See our work
            </motion.a>
          </motion.div>
        </div>
        <motion.div
          className="stack"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={go && { opacity: 1, scale: 1 }}
          transition={{ delay: b + 0.3, duration: 1, ease: EASE }}
        >
          <motion.div className="f f1" style={{ x: x1, y: y1 }}>
            <Shot c="#007DFE" t="Your Brand" v={0} />
          </motion.div>
          <motion.div className="f f2" style={{ x: x2, y: y2 }}>
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Shot c="#7C3AED" t="Online Store" v={1} />
            </motion.div>
          </motion.div>
          <motion.img
            className="badge"
            src="/logo.webp"
            alt=""
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>
      </div>
    </header>
  );
}

function Faq({ q, a }) {
  const [o, setO] = useState(false);
  return (
    <div className="fq">
      <button onClick={() => setO(!o)} aria-expanded={o}>
        {q}
        <motion.span animate={{ rotate: o ? 45 : 0 }}>+</motion.span>
      </button>
      <AnimatePresence initial={false}>
        {o && (
          <motion.p
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            {a}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  const [done, setDone] = useState(false);
  const [sel, setSel] = useState(null);
  const [gi, setGi] = useState(0);
  const [liveOpening, setLiveOpening] = useState(false);
  const { scrollYProgress } = useScroll();
  const prog = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const p = sel !== null ? PROJECTS[sel] : null;

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1500);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    document.body.style.overflow = p || !done ? "hidden" : "";
    const k = (e) => e.key === "Escape" && setSel(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [p, done]);

  const [sending, setSending] = useState(false);

  const send = (e) => {
    e.preventDefault();
    if (sending) return;

    const form = e.target;
    const d = new FormData(form);

    const msg = `Hi Autocraft Web, I’m ${d.get("n")} (${d.get("c")}). I need: ${d.get("t")}. ${d.get("m")}`;

    setSending(true);

    setTimeout(() => {
      window.open(
        `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`,
        "_blank",
      );

      setSending(false);
    }, 800);
  };

  return (
    <>
      <Preloader done={done} />
      <Cursor />
      <motion.div className="prog" style={{ scaleX: prog }} />
      <div className="nav">
        <div className="w nv">
          <a className="brand" href="#top">
            <img src="/logo.webp" alt="Autocraft Web logo" />
            <div className="Logotext">
              AUTO<span>CRAFT</span>
            </div>
          </a>
          <nav className="links" aria-label="Main">
            {["services", "work", "process", "about", "faq"].map((s) => (
              <a key={s} href={"#" + s}>
                {s[0].toUpperCase() + s.slice(1)}
              </a>
            ))}
          </nav>
          <a className="btn" href="#contact">
            Get a quote
          </a>
        </div>
      </div>

      <Hero go={done} />

      <div className="marq" aria-hidden="true">
        <div className="track">
          {[...TECH, ...TECH].map((t, i) => (
            <span key={i}>
              {t}
              <b>✦</b>
            </span>
          ))}
        </div>
      </div>

      <div className="strip">
        <div className="w feat">
          {FEATURES.map((f, i) => (
            <Reveal key={f[1]} d={i * 0.08} y={24}>
              <div className="it">
                <Icon n={f[0]} />
                <div>
                  {f[1]}
                  <small>{f[2]}</small>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <section id="services">
        <div className="w">
          <Reveal>
            <h2>What we build</h2>
            <p className="lead">
              Pick a service or tell us your goal. We will suggest the best fit
              for your budget.
            </p>
          </Reveal>
          <div className="grid">
            {SERVICES.map((s, i) => (
              <Reveal key={s[1]} d={(i % 3) * 0.1}>
                <motion.div
                  className="card"
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Icon n={s[0]} />
                  <h3>{s[1]}</h3>
                  <p>{s[2]}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="alt">
        <div className="w">
          <Reveal>
            <h2>Selected work</h2>
            <p className="lead">
              Real and concept projects that show our style. Tap any project to
              see it in full, with details and a live link.
            </p>
          </Reveal>
          <div className="work">
            {PROJECTS.map((x, i) => (
              <Reveal key={x.n} d={(i % 2) * 0.12}>
                <motion.button
                  className="proj"
                  onClick={() => {
                    setGi(0);
                    setSel(i);
                  }}
                  whileHover={{ y: -6 }}
                >
                  <motion.div layoutId={"img" + i} className="ph">
                    <Cover x={x} />
                  </motion.div>
                  <div className="pi">
                    <span>{x.k}</span>
                    <b>{x.n}</b>
                    <p>{x.d}</p>
                    <u>View project →</u>
                  </div>
                </motion.button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="process">
        <div className="w">
          <Reveal>
            <h2>How we work</h2>
            <p className="lead">
              Five clear steps, so you always know what happens next.
            </p>
          </Reveal>
          <div className="steps">
            <motion.div
              className="line"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: EASE }}
            />
            {STEPS.map((s, i) => (
              <Reveal key={s[1]} d={i * 0.12}>
                <div className="step">
                  <Icon n={s[0]} />
                  <h3>{s[1]}</h3>
                  <p>{s[2]}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="alt">
        <div className="w about">
          <Reveal className="llg">
            <img className="lg" src="/logo.webp" alt="Autocraft Web" />
          </Reveal>
          <Reveal d={0.15}>
            <h2>Built by a maker, for your business</h2>
            <p>
              Autocraft Web is a Surat-based web design studio. We believe a
              small business deserves the same quality website as a big brand,
              at a fair price.
            </p>
            <p>
              You talk directly to the person building your site, so nothing
              gets lost in between.
            </p>
            <div className="chips">
              {[
                "HTML & CSS",
                "JavaScript",
                "React",
                "WordPress",
                "Figma",
                "SEO basics",
              ].map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="faq">
        <div className="w">
          <Reveal>
            <h2>Common questions</h2>
          </Reveal>
          {FAQ.map((f) => (
            <Reveal key={f[0]} y={20}>
              <Faq q={f[0]} a={f[1]} />
            </Reveal>
          ))}
        </div>
      </section>

      <section id="contact" style={{ paddingTop: 20 }}>
        <div className="w">
          <Reveal>
            <div className="cta">
              <div>
                <h2>Let’s build yours.</h2>
                <p className="lead" style={{ marginBottom: 20 }}>
                  Share a few details and we reply within one working day.
                </p>
                <div className="cl">
                  <a href={`https://wa.me/${CONFIG.whatsapp}`}>
                    <Icon n="phone" />
                    {CONFIG.phone}
                  </a>
                  <a href={`mailto:${CONFIG.email}`}>
                    <Icon n="mail" />
                    {CONFIG.email}
                  </a>
                  <a href="#contact">
                    <Icon n="pin" />
                    {CONFIG.city}
                  </a>
                </div>
              </div>
              <form onSubmit={send}>
                <label>
                  Your name
                  <input name="n" required autoComplete="name" />
                </label>
                <label>
                  Phone
                  <input name="c" required />
                </label>
                <label>
                  What do you need?
                  <select name="t">
                    <option>Business website</option>
                    <option>Landing page</option>
                    <option>Online store</option>
                    <option>Website redesign</option>
                    <option>Not sure yet</option>
                  </select>
                </label>
                <label>
                  Details
                  <textarea name="m" rows="3" />
                </label>
                <motion.button
                  className={`btn wa-button ${sending ? "sending" : ""}`}
                  type="submit"
                  disabled={sending}
                  animate={{
                    width: sending ? 56 : 220,
                    borderRadius: sending ? 50 : 99,
                  }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <motion.span
                    animate={{
                      opacity: sending ? 0 : 1,
                      x: sending ? -20 : 0,
                    }}
                    transition={{ duration: 0.2 }}
                    className="wa-text"
                  >
                    Send on WhatsApp
                  </motion.span>

                  <motion.span
                    className="wa-icon"
                    animate={{
                      scale: sending ? 1 : 0,
                      opacity: sending ? 1 : 0,
                    }}
                    transition={{ delay: sending ? 0.25 : 0, duration: 0.25 }}
                  >
                    <svg
                      viewBox="0 0 32 32"
                      width="26"
                      height="26"
                      fill="currentColor"
                    >
                      <path d="M16 3C8.83 3 3 8.83 3 16c0 2.3.6 4.5 1.75 6.45L3 29l6.7-1.75A13 13 0 1 0 16 3zm0 23.5a10.5 10.5 0 0 1-5.35-1.47l-.38-.22-3.98 1.04 1.06-3.88-.25-.4A10.5 10.5 0 1 1 16 26.5zm5.77-7.88c-.32-.16-1.9-.94-2.2-1.04-.3-.11-.52-.16-.74.16-.22.33-.84 1.04-1.03 1.25-.19.22-.38.25-.7.08-.33-.16-1.38-.51-2.63-1.63-.97-.87-1.62-1.94-1.81-2.27-.19-.32-.02-.5.14-.66.14-.14.32-.38.49-.57.16-.19.21-.32.32-.54.1-.22.05-.4-.03-.57-.08-.16-.74-1.78-1.02-2.43-.27-.65-.55-.56-.74-.57h-.63c-.22 0-.57.08-.87.4-.3.32-1.14 1.12-1.14 2.74s1.17 3.18 1.33 3.4c.16.22 2.3 3.5 5.58 4.9.78.33 1.39.52 1.86.67.78.25 1.49.22 2.05.13.63-.1 1.9-.78 2.17-1.54.27-.76.27-1.4.19-1.54-.08-.14-.3-.22-.63-.38z" />
                    </svg>
                  </motion.span>
                </motion.button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      <footer>
        <div className="w ft">
          <a className="brand" href="#top">
            <img src="/logo.webp" alt="" />
            AUTO<span>CRAFT</span> WEB
          </a>
          <span>
            © 2026 Autocraft Web · <a href="https://www.instagram.com/autocraft.web?utm_source=ig_web_button_share_sheet&gwpx=ZDNlZDc0MzIxNw==">Instagram</a> ·{" "}
            <a href="https://linkedin.com/in/nayan-kindarkhediya-872b9242b">LinkedIn</a>
          </span>
        </div>
      </footer>

      <AnimatePresence>
        {p && (
          <motion.div
            className="ov"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSel(null)}
          >
            <div
              className="dlg"
              role="dialog"
              aria-modal="true"
              aria-label={p.n}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="x"
                aria-label="Close"
                onClick={() => setSel(null)}
              >
                ×
              </button>
              <motion.div layoutId={"img" + sel} className="dm">
                <Cover x={p} i={gi} />
              </motion.div>
              {p.img && p.img.length > 1 && (
                <div className="thumbs">
                  {p.img.map((s, n) => (
                    <button
                      key={s}
                      className={n === gi ? "on" : ""}
                      onClick={() => setGi(n)}
                      aria-label={`Screenshot ${n + 1}`}
                    >
                      <img src={s} alt="" />
                    </button>
                  ))}
                </div>
              )}
              <motion.div
                className="db"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <div>
                  <span className="kk">{p.k}</span>
                  <h3>{p.n}</h3>
                  <p>{p.d}</p>
                  <h4>The problem</h4>
                  <p>{p.p}</p>
                  <h4>Our solution</h4>
                  <p>{p.s}</p>
                  <h4>The result</h4>
                  <p>{p.r}</p>
                </div>
                <div>
                  <div>
                    <h4 style={{ marginTop: 0 }}>Built with</h4>
                    <div className="chips" style={{ margin: "8px 0 24px" }}>
                      {p.tech.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>

                    <motion.button
                      className="btn live-morph"
                      disabled={p.url === "#" || liveOpening}
                      onClick={() => {
                        if (p.url === "#" || liveOpening) return;

                        const tab = window.open("about:blank", "_blank");
                        setLiveOpening(true);

                        setTimeout(() => {
                          if (tab) tab.location.href = p.url;
                          setLiveOpening(false);
                        }, 1000);
                      }}
                      animate={{
                        width: liveOpening ? 58 : 220,
                        borderRadius: liveOpening ? 50 : 99,
                        scale: liveOpening ? 0.96 : 1,
                      }}
                      transition={{
                        duration: 0.45,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{
                        overflow: "hidden",
                        position: "relative",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        minHeight: 54,
                        padding: liveOpening ? 0 : "14px 24px",
                      }}
                    >
                      <AnimatePresence mode="wait">
                        {!liveOpening ? (
                          <motion.span
                            key="text"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            style={{ whiteSpace: "nowrap" }}
                          >
                            View live site →
                          </motion.span>
                        ) : (
                          <motion.span
                            key="loader"
                            initial={{ opacity: 0, scale: 0.4 }}
                            animate={{ opacity: 1, scale: 1 }}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <motion.span
                              style={{
                                width: 24,
                                height: 24,
                                border: "3px solid rgba(255,255,255,0.3)",
                                borderTopColor: "#fff",
                                borderRadius: "50%",
                              }}
                              animate={{ rotate: 360 }}
                              transition={{
                                duration: 0.7,
                                repeat: Infinity,
                                ease: "linear",
                              }}
                            />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.button>

                    <p style={{ marginTop: 14, fontSize: ".85rem" }}>
                      {p.concept
                        ? "Concept project by Autocraft Web."
                        : "Project by Autocraft Web."}
                    </p>
                  </div>
                  <p style={{ marginTop: 14, fontSize: ".85rem" }}>
                    {p.concept
                      ? "Concept project by Autocraft Web."
                      : "Project by Autocraft Web."}
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
