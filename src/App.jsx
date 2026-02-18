import { useState, useRef } from "react";
import styles from "./App.module.css";

const cards = [
  {
    number: "01",
    category: "TINY EXPERIMENT",
    title: "The $20 Landing Page Test",
    body: "Build a one-page site describing your product in under 2 hours. Run $20 in ads and measure how many people click 'Buy Now' — before you build anything. A 5% click-through rate means you're onto something real.",
    accent: "#FF6B35",
    bg: "#0D0D0D",
  },
  {
    number: "02",
    category: "CUSTOMER INSIGHT",
    title: "Shadow a Stranger's Morning",
    body: "Ask 3 potential customers if you can watch them do the task your product solves. Don't speak. Don't explain. Just observe for 20 minutes. You will learn more in those 20 minutes than in 10 customer interviews.",
    accent: "#FFD700",
    bg: "#0A0A14",
  },
  {
    number: "03",
    category: "STRATEGY",
    title: "Charge Before You Build",
    body: "Offer your unbuilt product at a discounted 'founding member' price. If no one pays, you have saved months of building. If 10 people pay, you have proof, cash, and your first customers — all before writing a line of code.",
    accent: "#00E5B0",
    bg: "#060F0D",
  },
  {
    number: "04",
    category: "NEW INSIGHT",
    title: "Mine the 1-Star Reviews",
    body: "Read every 1-star review of your top 3 competitors on Amazon, Yelp, or the App Store. These reviews are a treasure map of unmet needs. Each complaint is a feature request your competitor refused to build.",
    accent: "#E040FB",
    bg: "#0E060F",
  },
  {
    number: "05",
    category: "TINY EXPERIMENT",
    title: "The Concierge MVP",
    body: "Do the thing your app will eventually automate — manually, for 5 customers. If people keep paying you to do it by hand, you have validated demand. Then and only then, consider building software to scale it.",
    accent: "#FF4081",
    bg: "#100408",
  },
  {
    number: "06",
    category: "CUSTOMER INSIGHT",
    title: "The 'Last Time' Question",
    body: "In every interview, ask: 'Tell me about the last time you tried to solve this problem.' The specific, past-tense story reveals real behavior — not what they wish they did, but what they actually did. Mine every detail.",
    accent: "#64FFDA",
    bg: "#040E0A",
  },
  {
    number: "07",
    category: "STRATEGY",
    title: "Find Your Watering Holes",
    body: "Identify 3 online communities where your ideal customer already spends time — subreddits, Slack groups, Discord servers. Lurk for two weeks before posting. Learn the language, the pain, the inside jokes. Then speak their language.",
    accent: "#FF9800",
    bg: "#100800",
  },
  {
    number: "08",
    category: "NEW INSIGHT",
    title: "Map the Workaround",
    body: "Ask customers how they currently solve the problem — without your product. Draw every step, every tool, every duct-tape fix. The messiest workarounds reveal the highest-value problems. Complexity = willingness to pay.",
    accent: "#40C4FF",
    bg: "#030A10",
  },
  {
    number: "09",
    category: "TINY EXPERIMENT",
    title: "The Fake Door Test",
    body: "Add a button or feature to your product that doesn't exist yet. Track how many users click it. Greet them with 'Coming soon — join the waitlist.' High clicks = real demand. You just ran market research at zero cost.",
    accent: "#B2FF59",
    bg: "#070A03",
  },
  {
    number: "10",
    category: "STRATEGY",
    title: "Interview the Switchers",
    body: "Find 5 people who recently switched away from a competitor to anything else — even a manual process. Ask what made them finally leave. The tipping point they describe is your most powerful positioning statement.",
    accent: "#FF6B6B",
    bg: "#100303",
  },
];

const categoryColors = {
  "TINY EXPERIMENT": "#FF6B35",
  "CUSTOMER INSIGHT": "#64FFDA",
  "STRATEGY": "#FFD700",
  "NEW INSIGHT": "#E040FB",
};

export default function App() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(null);
  const [animating, setAnimating] = useState(false);
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);

  const navigate = (dir) => {
    if (animating) return;
    const next = dir === "next" ? current + 1 : current - 1;
    if (next < 0 || next >= cards.length) return;
    setDirection(dir);
    setAnimating(true);
    setTimeout(() => {
      setCurrent(next);
      setDirection(null);
      setAnimating(false);
    }, 320);
  };

  const goTo = (i) => {
    if (animating || i === current) return;
    setDirection(i > current ? "next" : "prev");
    setAnimating(true);
    setTimeout(() => {
      setCurrent(i);
      setDirection(null);
      setAnimating(false);
    }, 320);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
      navigate(dx < 0 ? "next" : "prev");
    }
    touchStartX.current = null;
  };

  const card = cards[current];

  const getTransform = () => {
    if (!animating) return "translateX(0) scale(1)";
    if (direction === "next") return "translateX(-110%) scale(0.88)";
    if (direction === "prev") return "translateX(110%) scale(0.88)";
    return "translateX(0)";
  };

  return (
    <div className={styles.shell}>
      {/* Header */}
      <header className={styles.header}>
        <span
          className={styles.headerDot}
          style={{ background: card.accent, boxShadow: `0 0 10px ${card.accent}` }}
        />
        <span className={styles.headerTitle}>customerinsight</span>
      </header>

      {/* Card */}
      <div
        className={styles.cardWrapper}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{
          transform: getTransform(),
          opacity: animating ? 0 : 1,
          transition: "transform 0.32s cubic-bezier(0.4,0,0.2,1), opacity 0.32s ease",
        }}
      >
        <div
          className={styles.card}
          style={{ background: card.bg, borderColor: "rgba(255,255,255,0.07)" }}
        >
          {/* Top bar */}
          <div
            className={styles.topBar}
            style={{
              background: card.accent,
              boxShadow: `0 0 20px ${card.accent}80`,
            }}
          />

          {/* Corner glow */}
          <div
            className={styles.cornerGlow}
            style={{ background: `${card.accent}12` }}
          />

          {/* Card number / category */}
          <div className={styles.cardMeta}>
            <span className={styles.cardNum}>{card.number}</span>
            <span
              className={styles.cardCategory}
              style={{ color: categoryColors[card.category] || card.accent }}
            >
              {card.category}
            </span>
          </div>

          {/* Title */}
          <h2 className={styles.cardTitle}>{card.title}</h2>

          {/* Divider */}
          <div className={styles.divider} style={{ background: `${card.accent}60` }} />

          {/* Body */}
          <p className={styles.cardBody}>{card.body}</p>

          {/* Tag */}
          <div
            className={styles.tag}
            style={{
              background: `${card.accent}18`,
              border: `1px solid ${card.accent}30`,
            }}
          >
            <span
              className={styles.tagDot}
              style={{ background: card.accent }}
            />
            <span className={styles.tagText} style={{ color: card.accent }}>
              action #{card.number}
            </span>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className={styles.nav}>
        <button
          className={styles.navBtn}
          onClick={() => navigate("prev")}
          disabled={current === 0}
          aria-label="Previous card"
        >
          ←
        </button>

        <div className={styles.dots}>
          {cards.map((_, i) => (
            <button
              key={i}
              className={styles.dot}
              style={{
                background: i === current ? "white" : "rgba(255,255,255,0.2)",
                width: i === current ? 20 : 6,
              }}
              onClick={() => goTo(i)}
              aria-label={`Go to card ${i + 1}`}
            />
          ))}
        </div>

        <button
          className={styles.navBtn}
          onClick={() => navigate("next")}
          disabled={current === cards.length - 1}
          aria-label="Next card"
        >
          →
        </button>
      </nav>

      <p className={styles.hint}>swipe left or right · {current + 1} of {cards.length}</p>
    </div>
  );
}
