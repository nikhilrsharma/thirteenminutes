import { useState, useEffect, useRef } from "react";

// ─── Google OAuth ─────────────────────────────────────────────────────────────
const GOOGLE_CLIENT_ID = "983885562951-riaokp80bs5ihggmsd4bek5hhmmpg31i.apps.googleusercontent.com";

// ─── Constants ───────────────────────────────────────────────────────────────
const MAX_MINUTES = 13;
const MAX_SECONDS = MAX_MINUTES * 60;
const MAX_POSTS_PER_DAY = 13;
const MAX_LIKES_PER_DAY = 13;
const MAX_COMMENTS_PER_DAY = 13;
const MAX_COMMENTS_PER_POST = 13;

const SPLASH_CTAS = ["Enter", "Walk", "Swim", "Bathe", "Jump", "Read", "Imbibe", "Ingest"];

const TAGLINES = [
  "a quieter kind of social",
  "verified thoughts",
  "social thoughts",
  "where thoughts stream",
  "thoughtful",
];

const TOPICS = [
  "Philosophy", "Astronomy", "Literature", "Jazz", "Architecture",
  "Neuroscience", "Film Noir", "Botany", "Stoicism", "Typography",
  "Quantum Physics", "Poetry", "Minimalism", "Deep Sea", "Mythology",
  "Calligraphy", "Solitude", "Chess", "Linguistics", "Ceramics",
  "Night Sky", "Mathematics", "Vintage", "Meditation", "Folklore",
  "Analog", "Silence", "Geometry", "Time", "Dreams",
  "Wanderlust", "Craftsmanship", "Monochrome", "Soundscapes", "Nostalgia",
  "Fermentation", "Woodworking", "Cartography", "Rain", "Libraries",
  "Clockwork", "Shadows", "Origami", "Tides", "Amber",
  "Weathering", "Patina", "Echoes", "Dusk", "Stillness"
];

const SAMPLE_USERS = [
  "quietmind", "duskwalker", "ink.on.paper", "half_light", "still.water",
  "nightowl", "paper.crane", "soft.focus", "void_echo", "thin.air",
  "dim.sum", "slow.burn", "raw.edge", "cold.brew", "pale.fire",
  "moon.jar", "fog.horn", "ash.tray", "old.soul", "new.leaf"
];

// ─── Profanity filter (common English list) ──────────────────────────────────
const PROFANITY_LIST = [
  "ass","asshole","bastard","bitch","bollocks","bullshit","cock","crap",
  "cunt","damn","dick","douche","douchebag","fag","faggot","fuck","fucking",
  "fucker","goddamn","hell","jackass","jerk","motherfucker","nigger","nigga",
  "piss","prick","pussy","shit","shitty","slut","twat","wanker","whore",
  "arse","arsehole","bellend","bloody","bugger","chink","coon","dago",
  "dyke","gook","kike","lesbo","minge","mong","nonce","paki","retard",
  "retarded","skank","spic","tit","tits","tosser","tranny","wop"
];

const PROFANITY_REGEX = new RegExp(
  "\\b(" + PROFANITY_LIST.join("|") + ")\\b", "i"
);

function containsProfanity(text) {
  return PROFANITY_REGEX.test(text);
}

function generatePosts() {
  const allTexts = [
    { text: "The unexamined life is not merely not worth living — it's not really lived at all. Every autopilot day is a small death.", topic: "Philosophy" },
    { text: "We spend so much time constructing the self that we forget the self is the construction.", topic: "Philosophy" },
    { text: "Certainty is the enemy of growth. The wisest people I know are comfortable saying 'I don't know.'", topic: "Philosophy" },
    { text: "There's something deeply human about asking questions we know have no answers.", topic: "Philosophy" },
    { text: "Watched the ISS pass overhead tonight. A tiny dot of light carrying six humans at 17,000 mph. Felt both enormous and microscopic.", topic: "Astronomy" },
    { text: "Every atom in your body was forged in a star. You are the universe experiencing itself.", topic: "Astronomy" },
    { text: "The light from some stars we see tonight began its journey before humans existed. We're always looking into the past.", topic: "Astronomy" },
    { text: "Re-reading Borges. Every sentence is a labyrinth that leads somewhere you didn't expect but somehow always needed to go.", topic: "Literature" },
    { text: "The best novels don't give you answers. They give you better questions.", topic: "Literature" },
    { text: "Started keeping a commonplace book. Amazing how differently you read when you know you'll write something down.", topic: "Literature" },
    { text: "Cleared out half my bookshelf today. The empty space feels more valuable than what filled it.", topic: "Minimalism" },
    { text: "Minimalism isn't about having less. It's about making room for what actually matters.", topic: "Minimalism" },
    { text: "The most powerful word in design and in life: enough.", topic: "Minimalism" },
    { text: "Spent an hour in an empty room today. No phone, no book. Just thinking. Highly recommended.", topic: "Minimalism" },
    { text: "Poetry is the art of saying what cannot be said. Every poem is a beautiful failure.", topic: "Poetry" },
    { text: "Reading Mary Oliver at dawn. Some words only work when the world is still waking up.", topic: "Poetry" },
    { text: "Wrote three lines today. Deleted two. The one that remained felt true.", topic: "Poetry" },
    { text: "Twenty minutes of sitting still taught me more about my mind than twenty years of thinking.", topic: "Meditation" },
    { text: "The gap between stimulus and response is where freedom lives. Meditation helped me find that gap.", topic: "Meditation" },
    { text: "Not every thought deserves your attention. Most of them are just weather passing through.", topic: "Meditation" },
    { text: "We measure time in hours and days, but we experience it in moments. Most of mine go unnoticed.", topic: "Time" },
    { text: "Wore an analog watch today. There's something grounding about watching time move physically.", topic: "Time" },
    { text: "The best moments are the ones where you forget time exists entirely.", topic: "Time" },
    { text: "Spent the whole weekend alone. Not lonely — alone. There's a universe of difference.", topic: "Solitude" },
    { text: "Some of my best conversations have been with silence.", topic: "Solitude" },
    { text: "Learning to be alone without being lonely is one of life's most underrated skills.", topic: "Solitude" },
    { text: "Had a dream where I was reading a book that doesn't exist. Woke up wanting to write it.", topic: "Dreams" },
    { text: "The line between sleeping dreams and waking ones is thinner than we think.", topic: "Dreams" },
    { text: "There's a word in Japanese — komorebi — for sunlight filtering through leaves. We need one for the sound of rain on a window.", topic: "Rain" },
    { text: "Walked in the rain without an umbrella today. Felt rebellious in the smallest, best way.", topic: "Rain" },
    { text: "Spent three hours in a library today. The silence there isn't empty — it's full of every book waiting to be opened.", topic: "Libraries" },
    { text: "Libraries are the last truly democratic spaces. Everyone gets the same access to infinity.", topic: "Libraries" },
    { text: "True silence isn't the absence of sound. It's the presence of attention.", topic: "Silence" },
    { text: "We're so afraid of silence that we fill every gap with noise. What are we running from?", topic: "Silence" },
    { text: "Found a handwritten letter from a friend in a box I hadn't opened in years. Some things hit different on paper.", topic: "Nostalgia" },
    { text: "Nostalgia isn't missing the past. It's missing who you were when you were there.", topic: "Nostalgia" },
    { text: "Watched a potter work for an hour today. The patience required to make something beautiful is itself beautiful.", topic: "Craftsmanship" },
    { text: "In a world of mass production, anything made by hand is a quiet act of rebellion.", topic: "Craftsmanship" },
    { text: "Some days the best thing you can do is exist gently.", topic: "Stillness" },
    { text: "Noticed the way light falls differently in winter. Sharper. More honest somehow.", topic: "Shadows" },
    { text: "The older I get, the more I value people who are comfortable with pauses in conversation.", topic: "Silence" },
    { text: "Wrote something today that I'll probably delete tomorrow. That's okay. The act of writing was the point.", topic: "Literature" },
    { text: "There's a kind of beauty in things that are slightly broken. The Japanese call it wabi-sabi.", topic: "Patina" },
    { text: "Listening to vinyl records. The crackle isn't a flaw — it's evidence of a life lived.", topic: "Analog" },
    { text: "Took the long way home. Discovered a street I'd never walked down in my own neighborhood.", topic: "Wanderlust" },
    { text: "The internet is infinite but my attention is not. Choosing what to focus on is the new literacy.", topic: "Typography" },
    { text: "Made bread from scratch today. Four ingredients, three hours, one perfect loaf. Time well spent.", topic: "Craftsmanship" },
    { text: "Reading by candlelight. Our ancestors weren't missing much — this is actually wonderful.", topic: "Vintage" },
    { text: "Every person you meet is fighting a battle you know nothing about. Kindness costs nothing.", topic: "Stoicism" },
    { text: "The moon looked different tonight. Or maybe I did.", topic: "Night Sky" },
    { text: "Started learning to draw. Being bad at something new is incredibly freeing.", topic: "Ceramics" },
    { text: "Sat in a café without my phone. Watched people. Remembered what observation feels like.", topic: "Solitude" },
    { text: "There are two kinds of tired: the kind that needs sleep, and the kind that needs peace.", topic: "Stillness" },
    { text: "A stranger smiled at me today. Simple. Unremarkable. I'm still thinking about it.", topic: "Echoes" },
    { text: "Collected leaves on my walk. Each one is a different shade of letting go.", topic: "Botany" },
    { text: "The best music is the kind that makes silence sound different afterward.", topic: "Soundscapes" },
    { text: "Spent the morning doing nothing. It was everything.", topic: "Stillness" },
    { text: "Writing with a fountain pen changes how you think. The slowness is the point.", topic: "Calligraphy" },
    { text: "Some conversations change you so quietly that you don't notice until years later.", topic: "Echoes" },
    { text: "Watched the sunset alone today. Some things don't need to be shared to be meaningful.", topic: "Dusk" },
    { text: "The most interesting people I know are the ones who are genuinely curious about everything.", topic: "Linguistics" },
    { text: "Found an old journal. Past me had no idea what was coming. I envy and pity them equally.", topic: "Nostalgia" },
    { text: "Tea tastes different when you actually pay attention to drinking it.", topic: "Meditation" },
    { text: "Walked through a graveyard. Read the stones. Everyone had a whole life in that dash between two dates.", topic: "Time" },
    { text: "Learning to say no has given me more than anything I ever said yes to.", topic: "Stoicism" },
    { text: "There's a tree outside my window that's been there longer than I've been alive. I find that comforting.", topic: "Botany" },
    { text: "The best ideas come in the shower because it's the only place we let our minds wander anymore.", topic: "Dreams" },
    { text: "Bought a secondhand book. Someone underlined the same passages I would have. We'll never meet but we understand each other.", topic: "Libraries" },
    { text: "Jazz is the sound of thinking out loud. Every solo is a conversation with uncertainty.", topic: "Jazz" },
    { text: "The tide doesn't argue with the shore. It just shows up, again and again.", topic: "Tides" },
    { text: "Folded a paper crane today. There's a meditation in the creases.", topic: "Origami" },
    { text: "Maps lie beautifully. They flatten a round world and make you believe you can hold it.", topic: "Cartography" },
    { text: "Old buildings remember things the city has forgotten. Every crack tells a story.", topic: "Architecture" },
    { text: "The neurons in your brain form more connections than there are stars in the galaxy. You are your own cosmos.", topic: "Neuroscience" },
    { text: "Chess taught me that the most powerful moves are often the quietest ones.", topic: "Chess" },
    { text: "Watched a film noir last night. The shadows had more to say than the dialogue.", topic: "Film Noir" },
    { text: "Deep sea creatures live their entire lives in darkness and still find each other. There's hope in that.", topic: "Deep Sea" },
    { text: "Every myth is a culture's way of saying: we were here, and we wondered about things.", topic: "Mythology" },
    { text: "Fermentation is patience made edible. Time is the secret ingredient.", topic: "Fermentation" },
    { text: "Built a shelf from scratch today. There's something honest about wood and simple joints.", topic: "Woodworking" },
    { text: "The inside of a clock is a tiny universe of intention. Every gear has a purpose.", topic: "Clockwork" },
    { text: "Amber is just tree tears that outlived the tree by millions of years. Grief preserved as beauty.", topic: "Amber" },
    { text: "Things that weather well are things that were made with care. Patina is earned, not applied.", topic: "Weathering" },
    { text: "Monochrome photography strips away distraction. What's left is structure, light, and feeling.", topic: "Monochrome" },
    { text: "Folklore is the internet of the ancient world. Stories shared, remixed, passed on.", topic: "Folklore" },
  ];

  const now = Date.now();
  const thirteenDays = 13 * 24 * 60 * 60 * 1000;

  return allTexts.map((item, i) => ({
    id: `post-${i}`,
    user: SAMPLE_USERS[Math.floor(Math.random() * SAMPLE_USERS.length)],
    text: item.text,
    topic: item.topic,
    date: new Date(now - Math.random() * thirteenDays),
    likes: Math.floor(Math.random() * 250),
    comments: [],
  }));
}

function formatDate(date) {
  const d = new Date(date);
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

// ─── Algorithm: popularity + user prefs + randomness ─────────────────────────
function rankPosts(posts, likedPosts, allPosts) {
  const interestMap = {};
  const interactedIds = new Set([...likedPosts]);
  interactedIds.forEach(id => {
    const p = allPosts.find(x => x.id === id);
    if (p) interestMap[p.topic] = (interestMap[p.topic] || 0) + 1;
  });

  return posts
    .map(post => {
      const popularityScore = (post.likes + (post.comments || []).length * 3) / 300;
      const interestScore = interestMap[post.topic] ? Math.min(interestMap[post.topic] / 5, 1) : 0;
      const randomScore = Math.random();
      const hasInteractions = interactedIds.size > 0;
      const finalScore = hasInteractions
        ? popularityScore * 0.35 + interestScore * 0.30 + randomScore * 0.35
        : popularityScore * 0.50 + randomScore * 0.50;
      return { ...post, _score: finalScore };
    })
    .sort((a, b) => b._score - a._score);
}

// ─── Styles ──────────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300;1,400&family=JetBrains+Mono:wght@300;400&display=swap');

  :root {
    --bg-primary: #0a0a0a;
    --bg-secondary: #111111;
    --bg-tertiary: #1a1a1a;
    --border: #222222;
    --border-light: #2a2a2a;
    --text-primary: #e8e4e0;
    --text-secondary: #8a8580;
    --text-tertiary: #5a5550;
    --accent: #d4a574;
    --accent-dim: #d4a57433;
    --danger: #c45c5c;
    --disabled: #3a3530;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    background: var(--bg-primary);
    color: var(--text-primary);
    font-family: 'DM Sans', sans-serif;
    font-weight: 300;
    -webkit-font-smoothing: antialiased;
  }

  .app-container {
    min-height: 100vh;
    background: var(--bg-primary);
  }

  /* ── Splash ── */
  .splash-screen {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    animation: fadeIn 1.2s ease;
  }

  .splash-title {
    font-family: 'Instrument Serif', serif;
    font-size: clamp(3rem, 8vw, 5.5rem);
    font-weight: 400;
    color: var(--text-primary);
    letter-spacing: -0.03em;
    margin-bottom: 0.4rem;
  }

  .splash-title em { color: var(--accent); font-style: italic; }

  .splash-tagline {
    color: var(--accent);
    font-size: 0.95rem;
    margin-bottom: 3.5rem;
    letter-spacing: 0.04em;
    font-weight: 300;
    animation: taglineFade 2s ease 0.5s both;
  }

  @keyframes taglineFade {
    from { opacity: 0; transform: translateY(6px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .splash-enter {
    padding: 0.85rem 3.5rem;
    border: 1px solid var(--accent);
    border-radius: 100px;
    background: transparent;
    color: var(--accent);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.92rem;
    font-weight: 400;
    cursor: pointer;
    transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
    letter-spacing: 0.05em;
    animation: taglineFade 2s ease 1s both;
  }

  .splash-enter:hover {
    background: var(--accent);
    color: var(--bg-primary);
    padding: 0.85rem 4.5rem;
  }

  /* ── Fixed Top ── */
  .fixed-top {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
    background: var(--bg-primary);
  }

  .fixed-top-spacer {
    height: 132px;
  }

  /* ── Header ── */
  .header {
    background: rgba(10, 10, 10, 0.85);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--border);
    padding: 0 2rem;
  }

  .header-inner {
    max-width: 620px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 64px;
  }

  .logo {
    font-family: 'Instrument Serif', serif;
    font-size: 1.35rem;
    color: var(--text-primary);
    letter-spacing: -0.02em;
    white-space: nowrap;
  }

  .logo em { color: var(--accent); font-style: italic; }

  /* ── Timer ── */
  .timer-container { display: flex; align-items: center; gap: 0.6rem; }

  .timer-ring { width: 32px; height: 32px; }

  .timer-ring svg { width: 32px; height: 32px; transform: rotate(-90deg); }

  .timer-ring-bg { fill: none; stroke: var(--border); stroke-width: 2.5; }

  .timer-ring-progress {
    fill: none;
    stroke: var(--accent);
    stroke-width: 2.5;
    stroke-linecap: round;
    transition: stroke-dashoffset 1s linear;
  }

  .timer-ring-critical .timer-ring-progress {
    stroke: var(--danger);
    animation: timerPulse 2s ease-in-out infinite;
  }

  @keyframes timerPulse { 0%,100%{opacity:1;} 50%{opacity:0.5;} }

  .timer-text {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.75rem;
    color: var(--text-secondary);
    letter-spacing: 0.03em;
    min-width: 42px;
  }

  .timer-text.critical { color: var(--danger); }

  /* ── Nav ── */
  .nav-tabs {
    display: flex;
    border-bottom: 1px solid var(--border);
    max-width: 620px;
    margin: 0 auto;
  }

  .nav-tab {
    flex: 1;
    padding: 0.85rem 1rem;
    background: none;
    border: none;
    color: var(--text-secondary);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.8rem;
    font-weight: 400;
    cursor: pointer;
    transition: all 0.3s ease;
    letter-spacing: 0.04em;
    position: relative;
    text-align: center;
  }

  .nav-tab:hover { color: var(--text-primary); }
  .nav-tab.active { color: var(--text-primary); }

  .nav-tab.active::after {
    content: '';
    position: absolute;
    bottom: -1px;
    left: 20%;
    right: 20%;
    height: 1px;
    background: var(--accent);
  }

  /* ── Feed ── */
  .feed-container { max-width: 620px; margin: 0 auto; padding: 0 1rem; }

  /* ── Limits ── */
  .limits-bar {
    display: flex;
    justify-content: center;
    gap: 1.5rem;
    padding: 0.7rem 1rem;
    border-bottom: 1px solid var(--border);
    flex-wrap: wrap;
  }

  .limit-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.65rem;
    color: var(--accent);
    letter-spacing: 0.03em;
  }

  .limit-badge {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.68rem;
    color: var(--accent);
    letter-spacing: 0.03em;
  }

  .limit-badge span { color: var(--accent); }
  .limit-badge.exhausted span { color: var(--danger); }

  .invisible-badge {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.62rem;
    color: var(--text-tertiary);
    letter-spacing: 0.05em;
    padding: 0.25rem 0.6rem 0;
    font-style: italic;
    opacity: 0.7;
  }

  /* ── Post Card ── */
  .post-card {
    border-bottom: 1px solid var(--border);
    padding: 0.9rem 0.5rem;
    animation: postFadeIn 0.5s ease;
  }

  @keyframes postFadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .post-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 0.8rem;
  }

  .post-user { font-size: 0.85rem; color: var(--accent); font-weight: 400; }

  .clickable {
    cursor: pointer;
    transition: all 0.2s ease;
    text-decoration: underline;
    text-decoration-color: transparent;
    text-underline-offset: 3px;
  }

  .clickable:hover {
    text-decoration-color: currentColor;
    opacity: 0.85;
  }

  /* ── Profile ── */
  .profile-header {
    padding: 1.2rem 0.5rem;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .profile-back {
    background: none;
    border: 1px solid var(--border);
    border-radius: 100px;
    color: var(--text-secondary);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.75rem;
    padding: 0.35rem 0.9rem;
    cursor: pointer;
    transition: all 0.3s ease;
    flex-shrink: 0;
  }

  .profile-back:hover { border-color: var(--accent); color: var(--accent); }

  .profile-name {
    font-family: 'Instrument Serif', serif;
    font-size: 1.2rem;
    color: var(--accent);
  }

  .profile-section-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.68rem;
    color: var(--text-secondary);
    letter-spacing: 0.04em;
    padding: 0.8rem 0.5rem 0.3rem;
  }

  .profile-reply {
    padding: 0.6rem 0.5rem;
    border-bottom: 1px solid var(--border);
    animation: postFadeIn 0.4s ease;
  }

  .profile-reply-context {
    font-size: 0.72rem;
    color: var(--text-tertiary);
    margin-bottom: 0.3rem;
    font-style: italic;
  }

  .profile-reply-text {
    font-size: 0.85rem;
    color: var(--text-secondary);
    font-weight: 300;
    line-height: 1.5;
  }

  .post-date {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.7rem;
    color: var(--text-secondary);
    letter-spacing: 0.03em;
  }

  .post-topic {
    display: inline-block;
    font-size: 0.68rem;
    color: var(--accent);
    opacity: 0.7;
    margin-left: 0.75rem;
    letter-spacing: 0.04em;
  }

  .post-text {
    font-size: 0.95rem;
    line-height: 1.65;
    color: var(--text-primary);
    font-weight: 300;
    margin-bottom: 0.5rem;
    cursor: pointer;
    transition: color 0.2s ease;
    position: relative;
  }

  .post-text:hover { color: var(--accent); }

  .post-text-hint {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.65rem;
    color: var(--text-primary);
    margin-left: 0.4rem;
    opacity: 0;
    transition: opacity 0.2s ease;
  }

  .post-card:hover .post-text-hint { opacity: 0.75; }

  .post-actions { display: flex; align-items: center; gap: 1.5rem; }

  .post-action-btn {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    background: none;
    border: none;
    color: var(--text-tertiary);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.78rem;
    cursor: pointer;
    transition: all 0.25s ease;
    padding: 0.3rem 0;
    position: relative;
  }

  .post-action-btn:hover:not(.disabled-action) { color: var(--text-secondary); }
  .post-action-btn.liked { color: var(--danger); }

  .post-action-btn svg {
    width: 16px;
    height: 16px;
    transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .post-action-btn:hover:not(.disabled-action) svg { transform: scale(1.15); }

  .post-action-btn.liked svg {
    animation: heartPop 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }

  @keyframes heartPop { 0%{transform:scale(1);} 50%{transform:scale(1.4);} 100%{transform:scale(1);} }

  .post-action-btn.disabled-action {
    cursor: not-allowed;
    color: var(--disabled);
  }

  .post-action-btn.disabled-action .strike-line {
    position: absolute;
    left: -1px;
    top: 50%;
    width: 18px;
    height: 1.5px;
    background: var(--danger);
    opacity: 0.65;
    transform: rotate(-45deg);
    transform-origin: center;
    pointer-events: none;
    border-radius: 1px;
  }

  /* ── Comments ── */
  .comments-section {
    margin-top: 0.8rem;
    padding-top: 0.8rem;
    border-top: 1px solid var(--border);
  }

  .comments-cap {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.65rem;
    color: var(--text-tertiary);
    margin-bottom: 0.5rem;
    letter-spacing: 0.03em;
  }

  .comment { padding: 0.5rem 0; display: flex; gap: 0.6rem; align-items: flex-start; }

  .comment-body { flex: 1; display: flex; align-items: baseline; gap: 0.5rem; flex-wrap: wrap; }

  .comment-delete {
    background: none;
    border: none;
    color: var(--text-secondary);
    cursor: pointer;
    padding: 0.1rem;
    display: flex;
    align-items: center;
    opacity: 0;
    transition: opacity 0.2s ease, color 0.2s ease;
    flex-shrink: 0;
    margin-left: auto;
  }

  .comment:hover .comment-delete { opacity: 1; }
  .comment-delete:hover { color: var(--danger); }

  .post-delete-btn {
    background: none;
    border: none;
    color: var(--text-secondary);
    cursor: pointer;
    padding: 0.3rem;
    display: flex;
    align-items: center;
    opacity: 0;
    transition: opacity 0.2s ease, color 0.2s ease;
    margin-left: auto;
  }

  .post-card:hover .post-delete-btn,
  .detail-post:hover .post-delete-btn { opacity: 1; }
  .post-delete-btn:hover { color: var(--danger); }

  .comment-user {
    font-size: 0.78rem;
    color: var(--text-secondary);
    font-weight: 500;
    white-space: nowrap;
  }

  .comment-text {
    font-size: 0.82rem;
    color: var(--text-secondary);
    font-weight: 300;
    line-height: 1.5;
  }

  .comment-input-row { display: flex; gap: 0.6rem; margin-top: 0.6rem; }

  .comment-input {
    flex: 1;
    background: var(--bg-secondary);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 0.55rem 0.8rem;
    color: var(--text-primary);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.82rem;
    font-weight: 300;
    outline: none;
    transition: border-color 0.3s ease;
  }

  .comment-input:focus { border-color: var(--border-light); }
  .comment-input::placeholder { color: var(--text-tertiary); }

  .comment-submit {
    padding: 0.55rem 1rem;
    border: 1px solid var(--border);
    border-radius: 8px;
    background: transparent;
    color: var(--text-secondary);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.78rem;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .comment-submit:hover:not(:disabled) { border-color: var(--accent); color: var(--accent); }
  .comment-submit:disabled { opacity: 0.3; cursor: not-allowed; }

  /* ── Compose ── */
  .compose-area { padding: 0.9rem 0.5rem; border-bottom: 1px solid var(--border); }

  .compose-textarea {
    width: 100%;
    min-height: calc(100vh - 260px);
    background: var(--bg-secondary);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 1rem;
    color: var(--text-primary);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.92rem;
    font-weight: 300;
    line-height: 1.6;
    resize: vertical;
    outline: none;
    transition: border-color 0.3s ease;
  }

  .compose-textarea:focus { border-color: var(--border-light); }
  .compose-textarea::placeholder { color: var(--text-tertiary); }

  .compose-hint {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.62rem;
    color: var(--text-tertiary);
    letter-spacing: 0.03em;
    margin-top: 0.5rem;
    font-style: italic;
  }

  .compose-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 0.8rem;
  }

  .compose-counter {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.72rem;
    color: var(--text-tertiary);
  }

  .compose-btn {
    padding: 0.6rem 1.8rem;
    border: 1px solid var(--accent);
    border-radius: 100px;
    background: transparent;
    color: var(--accent);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.82rem;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .compose-btn:hover:not(:disabled) { background: var(--accent); color: var(--bg-primary); }
  .compose-btn:disabled { opacity: 0.3; cursor: not-allowed; }

  .empty-state {
    text-align: center;
    padding: 4rem 2rem;
    color: var(--text-tertiary);
    font-size: 0.9rem;
    font-weight: 300;
  }

  /* ── New posts ── */
  .new-posts-btn {
    position: fixed;
    top: 142px;
    left: 50%;
    transform: translateX(-50%);
    padding: 0.5rem 1.2rem;
    border: 1px solid var(--accent);
    border-radius: 100px;
    background: rgba(10, 10, 10, 0.95);
    backdrop-filter: blur(10px);
    color: var(--accent);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.78rem;
    cursor: pointer;
    z-index: 99;
    animation: slideDown 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    transition: all 0.3s ease;
  }

  .new-posts-btn:hover { background: var(--accent); color: var(--bg-primary); }

  @keyframes slideDown {
    from { opacity: 0; transform: translateX(-50%) translateY(-10px); }
    to { opacity: 1; transform: translateX(-50%) translateY(0); }
  }

  .new-posts-btn .dot {
    display: inline-block;
    width: 5px;
    height: 5px;
    background: var(--accent);
    border-radius: 50%;
    margin-right: 0.5rem;
    vertical-align: middle;
    animation: dotPulse 2s ease-in-out infinite;
  }

  .new-posts-btn:hover .dot { background: var(--bg-primary); }

  @keyframes dotPulse { 0%,100%{opacity:1;transform:scale(1);} 50%{opacity:0.4;transform:scale(0.7);} }

  .refresh-btn-static {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.45rem 1.2rem;
    border: 1px solid var(--border);
    border-radius: 100px;
    background: var(--bg-secondary);
    color: var(--text-tertiary);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.76rem;
    cursor: pointer;
    transition: all 0.3s ease;
    letter-spacing: 0.02em;
  }

  .refresh-btn-static:hover { border-color: var(--accent); color: var(--accent); }

  .refresh-btn-static svg {
    width: 12px;
    height: 12px;
    transition: transform 0.4s ease;
  }

  .refresh-btn-static:hover svg { transform: rotate(180deg); }

  /* ── Time Up ── */
  /* Phase 1: dissolution wrapper — the entire app blurs and fragments outward */
  .dissolve-wrapper {
    position: fixed;
    inset: 0;
    z-index: 900;
    pointer-events: none;
    animation: dissolveOut 2.8s cubic-bezier(0.4, 0, 1, 1) forwards;
  }

  @keyframes dissolveOut {
    0%   { opacity: 1; filter: blur(0px) brightness(1); transform: scale(1); }
    30%  { opacity: 0.9; filter: blur(1px) brightness(1.15); transform: scale(1.005); }
    60%  { opacity: 0.5; filter: blur(8px) brightness(1.4); transform: scale(1.02); }
    100% { opacity: 0; filter: blur(24px) brightness(2); transform: scale(1.06); }
  }

  /* Individual UI shards that scatter before the canvas takes over */
  .shard {
    position: fixed;
    border-radius: 4px;
    background: var(--accent);
    opacity: 0;
    animation: shardFly var(--dur, 1.6s) var(--delay, 0s) cubic-bezier(0.2, 0, 0.8, 1) forwards;
  }

  @keyframes shardFly {
    0%   { opacity: 0.7; transform: translate(0,0) rotate(0deg) scale(1); }
    100% { opacity: 0; transform: translate(var(--tx,80px), var(--ty,-120px)) rotate(var(--rot,45deg)) scale(0.2); }
  }

  /* Phase 2: the full-screen particle canvas */
  .timeup-overlay {
    position: fixed;
    inset: 0;
    background: var(--bg-primary);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    opacity: 0;
    animation: timeupFadeIn 1.2s ease 2.6s forwards;
  }

  @keyframes fadeIn { from{opacity:0;} to{opacity:1;} }
  @keyframes timeupFadeIn { from{opacity:0;} to{opacity:1;} }

  .timeup-canvas {
    position: absolute;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
  }

  /* Each floating dot — properties set via inline style */
  .td {
    position: absolute;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 35%, rgba(255,255,255,0.35), var(--dot-color, rgba(212,165,116,0.18)) 60%, transparent);
    animation:
      tdFloat var(--fl, 18s) var(--fd, 0s) ease-in-out infinite alternate,
      tdPulse var(--pl, 6s)  var(--pd, 0s) ease-in-out infinite alternate,
      tdDrift var(--dl, 32s) var(--dd, 0s) linear infinite;
    will-change: transform, opacity;
  }

  @keyframes tdFloat {
    0%   { transform: translateY(0px) translateX(0px); }
    33%  { transform: translateY(var(--fy, -28px)) translateX(var(--fx, 12px)); }
    66%  { transform: translateY(var(--fy2, 18px)) translateX(var(--fx2, -20px)); }
    100% { transform: translateY(var(--fy3, -10px)) translateX(var(--fx3, 30px)); }
  }

  @keyframes tdPulse {
    0%   { opacity: var(--oa, 0.08); transform: scale(1); }
    50%  { opacity: var(--ob, 0.22); transform: scale(var(--ps, 1.3)); }
    100% { opacity: var(--oa, 0.08); transform: scale(0.85); }
  }

  @keyframes tdDrift {
    0%   { left: var(--sx); top: var(--sy); }
    25%  { left: calc(var(--sx) + var(--dx1, 4vw)); top: calc(var(--sy) + var(--dy1, -3vh)); }
    50%  { left: calc(var(--sx) + var(--dx2, -2vw)); top: calc(var(--sy) + var(--dy2, 6vh)); }
    75%  { left: calc(var(--sx) + var(--dx3, 5vw)); top: calc(var(--sy) + var(--dy3, 2vh)); }
    100% { left: var(--sx); top: var(--sy); }
  }

  /* A slow, wide orbiting ring of dots */
  .td-orbit-group {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    animation: orbitSpin var(--os, 60s) linear infinite;
  }

  @keyframes orbitSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

  .td-orbit-dot {
    position: absolute;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 35%, rgba(255,255,255,0.4), var(--dot-color, rgba(212,165,116,0.3)));
    animation: orbitPulse var(--op, 4s) var(--opd, 0s) ease-in-out infinite alternate;
    transform: translate(var(--or, 120px), 0px);
  }

  @keyframes orbitPulse {
    0%   { opacity: 0.06; transform: translate(var(--or, 120px), 0px) scale(0.8); }
    100% { opacity: 0.28; transform: translate(var(--or, 120px), 0px) scale(1.2); }
  }

  /* The text that fades in last */
  .timeup-text-wrap {
    position: relative;
    z-index: 10;
    text-align: center;
    pointer-events: none;
    padding: 2.5rem 3rem;
    border-radius: 20px;
    background: radial-gradient(ellipse at center, rgba(10,10,10,0.75) 0%, rgba(10,10,10,0.0) 100%);
    backdrop-filter: blur(2px);
    animation: textRise 1.8s cubic-bezier(0.16, 1, 0.3, 1) 3.4s both;
  }

  @keyframes textRise {
    from { opacity: 0; transform: translateY(16px); filter: blur(4px); }
    to   { opacity: 1; transform: translateY(0);    filter: blur(0); }
  }

  .timeup-text {
    font-family: 'Instrument Serif', serif;
    font-size: clamp(2rem, 5vw, 3.2rem);
    color: #f0ece8;
    text-align: center;
    margin-bottom: 0.9rem;
    animation: textBreath 6s ease-in-out infinite 5.2s;
    letter-spacing: -0.01em;
    text-shadow: 0 0 40px rgba(10,10,10,0.9), 0 2px 16px rgba(10,10,10,0.8);
  }

  .timeup-text em { color: var(--accent); font-style: italic; filter: drop-shadow(0 0 12px rgba(212,165,116,0.5)); }

  @keyframes textBreath { 0%,100%{opacity:1;} 50%{opacity:0.65;} }

  .timeup-sub {
    font-weight: 300;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    font-size: 0.72rem;
    color: #9a9590;
    text-shadow: 0 1px 12px rgba(10,10,10,1);
    animation: textBreath 6s ease-in-out infinite 7s;
  }

  /* ── Detail Panel (Twitter/X-style slide-over) ── */
  .detail-panel {
    position: fixed;
    top: 132px;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 200;
    background: var(--bg-primary);
    overflow-y: auto;
    transform: translateX(100%);
    transition: transform 0.32s cubic-bezier(0.4, 0, 0.2, 1);
    will-change: transform;
  }

  .detail-panel.open {
    transform: translateX(0);
  }

  .detail-panel.closing {
    transform: translateX(100%);
  }

  /* dim the stream behind the panel */
  .stream-dimmer {
    position: fixed;
    top: 132px;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0);
    z-index: 199;
    pointer-events: none;
    transition: background 0.32s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .stream-dimmer.active {
    background: rgba(0, 0, 0, 0.45);
    pointer-events: auto;
  }

  /* Detail panel's back bar — sticky inside the panel */
  .detail-fixed-header {
    position: sticky;
    top: 0;
    z-index: 210;
    background: rgba(10, 10, 10, 0.95);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--border);
    height: 48px;
  }

  .detail-header-inner {
    max-width: 620px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    height: 48px;
    padding: 0 1rem;
  }

  .detail-header-back {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    background: none;
    border: none;
    color: var(--text-secondary);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.82rem;
    font-weight: 400;
    cursor: pointer;
    padding: 0.4rem 0;
    transition: color 0.2s ease;
    flex-shrink: 0;
    letter-spacing: 0.01em;
  }

  .detail-header-back:hover { color: var(--accent); }

  .detail-header-back svg {
    transition: transform 0.2s ease;
    flex-shrink: 0;
  }

  .detail-header-back:hover svg { transform: translateX(-3px); }

  /* Content area sits naturally below the sticky header */
  .detail-view {
    max-width: 620px;
    margin: 0 auto;
    padding: 0 1rem 4rem;
  }

  /* Hide the old inline back button — navigation is now in the header */
  .detail-back { display: none; }

  .detail-post {
    padding: 0.8rem 0.5rem 1rem;
    border-bottom: 1px solid var(--border);
  }

  .detail-text {
    font-size: 1.05rem;
    line-height: 1.7;
    color: var(--text-primary);
    font-weight: 300;
    margin-bottom: 1rem;
  }

  .detail-replies-header {
    padding: 0.7rem 0.5rem;
    border-bottom: 1px solid var(--border);
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.68rem;
    color: var(--text-tertiary);
    letter-spacing: 0.03em;
  }

  .detail-replies {
    padding: 0 0.5rem;
  }

  .detail-reply-input {
    display: flex;
    gap: 0.6rem;
    padding: 0.8rem 0.5rem;
    border-top: 1px solid var(--border);
    position: sticky;
    bottom: 0;
    background: var(--bg-primary);
  }

  .detail-replies-full {
    padding: 1rem 0.5rem;
    font-size: 0.75rem;
    color: var(--text-tertiary);
    font-style: italic;
    text-align: center;
  }

  /* ── Toast ── */
  .toast {
    position: fixed;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
    background: var(--bg-tertiary);
    border: 1px solid var(--accent);
    border-radius: 10px;
    padding: 0.7rem 1.4rem;
    color: var(--accent);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.78rem;
    font-weight: 400;
    z-index: 200;
    animation: toastIn 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    max-width: 90vw;
    text-align: center;
    letter-spacing: 0.01em;
  }

  @keyframes toastIn {
    from { opacity: 0; transform: translateX(-50%) translateY(10px); }
    to { opacity: 1; transform: translateX(-50%) translateY(0); }
  }

  ::-webkit-scrollbar{width:4px;}
  ::-webkit-scrollbar-track{background:transparent;}
  ::-webkit-scrollbar-thumb{background:var(--border);border-radius:4px;}

  /* ── Auth Screen ── */
  .auth-screen {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 2rem;
    animation: fadeIn 1s ease;
  }

  .auth-card {
    width: 100%;
    max-width: 380px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
  }

  .auth-logo {
    font-family: 'Instrument Serif', serif;
    font-size: clamp(2.2rem, 6vw, 3.2rem);
    font-weight: 400;
    color: var(--text-primary);
    letter-spacing: -0.03em;
    text-align: center;
  }

  .auth-logo em { color: var(--accent); font-style: italic; }

  .auth-tagline {
    color: var(--text-tertiary);
    font-size: 0.82rem;
    letter-spacing: 0.06em;
    text-align: center;
    margin-top: -1.2rem;
    font-weight: 300;
  }

  .auth-divider {
    width: 1px;
    height: 48px;
    background: linear-gradient(to bottom, transparent, var(--border), transparent);
  }

  .auth-prompt {
    font-size: 0.88rem;
    color: var(--text-secondary);
    font-weight: 300;
    text-align: center;
    line-height: 1.6;
  }

  .auth-google-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    width: 100%;
    padding: 0.9rem 1.5rem;
    background: var(--bg-secondary);
    border: 1px solid var(--border-light);
    border-radius: 12px;
    color: var(--text-primary);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.88rem;
    font-weight: 400;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    letter-spacing: 0.01em;
  }

  .auth-google-btn:hover {
    border-color: var(--accent);
    background: var(--bg-tertiary);
    transform: translateY(-1px);
    box-shadow: 0 4px 24px rgba(212, 165, 116, 0.08);
  }

  .auth-google-btn:active { transform: translateY(0); }

  .auth-google-btn svg { flex-shrink: 0; }

  .auth-note {
    font-size: 0.72rem;
    color: var(--text-tertiary);
    text-align: center;
    line-height: 1.6;
    font-weight: 300;
    max-width: 280px;
  }

  .auth-user-bar {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.4rem 0.9rem 0.4rem 0.5rem;
    background: var(--bg-secondary);
    border: 1px solid var(--border);
    border-radius: 100px;
    font-size: 0.78rem;
    color: var(--text-secondary);
  }

  .auth-user-avatar {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    object-fit: cover;
  }

  .auth-user-avatar-placeholder {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: var(--accent-dim);
    border: 1px solid var(--accent);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.6rem;
    color: var(--accent);
    flex-shrink: 0;
  }

  .auth-error {
    font-size: 0.78rem;
    color: var(--danger);
    text-align: center;
    animation: fadeIn 0.3s ease;
  }

  .auth-loading {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
  }

  .auth-loading-ring {
    width: 36px;
    height: 36px;
    border: 2px solid var(--border);
    border-top-color: var(--accent);
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin { to { transform: rotate(360deg); } }

  .auth-loading-text {
    font-size: 0.82rem;
    color: var(--text-tertiary);
    font-weight: 300;
  }
`;

// ─── Icons ───────────────────────────────────────────────────────────────────
const HeartIcon = ({ filled }) => (
  <svg viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);

const CommentIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>
);

const RefreshIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10"/>
    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
  </svg>
);

const TrashIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="13" height="13">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6l-1 14H6L5 6"/>
    <path d="M10 11v6M14 11v6"/>
    <path d="M9 6V4h6v2"/>
  </svg>
);

// ─── Google Auth Screen ──────────────────────────────────────────────────────
function GoogleAuthScreen({ onAuth }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [scriptReady, setScriptReady] = useState(false);
  const tagline = useRef(TAGLINES[Math.floor(Math.random() * TAGLINES.length)]);

  useEffect(() => {
    // Check localStorage for existing session
    const checkSession = async () => {
      try {
        const stored = localStorage.getItem("auth_user");
        if (stored) {
          const user = JSON.parse(stored);
          if (user && user.email) { onAuth(user); return; }
        }
      } catch (_) {}

      // Load Google Identity Services script
      if (window.google?.accounts) { setScriptReady(true); return; }
      const script = document.createElement("script");
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      script.defer = true;
      script.onload = () => setScriptReady(true);
      script.onerror = () => setError("Could not load Google Sign-In. Check your connection.");
      document.head.appendChild(script);
    };
    checkSession();
  }, []);

  const handleGoogleSignIn = () => {
    if (!window.google?.accounts) {
      setError("Google Sign-In not ready yet. Please try again.");
      return;
    }
    setLoading(true);
    setError(null);

    const client = window.google.accounts.oauth2.initTokenClient({
      client_id: GOOGLE_CLIENT_ID,
      scope: "openid email profile",
      callback: async (tokenResponse) => {
        if (tokenResponse.error) {
          setError("Sign-in was cancelled or failed. Please try again.");
          setLoading(false);
          return;
        }
        try {
          // Fetch user info using the access token
          const res = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
            headers: { Authorization: `Bearer ${tokenResponse.access_token}` }
          });
          const userInfo = await res.json();
          const user = {
            email: userInfo.email,
            name: userInfo.name,
            picture: userInfo.picture,
            sub: userInfo.sub,
          };
          // Persist session
          localStorage.setItem("auth_user", JSON.stringify(user));
          onAuth(user);
        } catch (e) {
          setError("Failed to retrieve account info. Please try again.");
          setLoading(false);
        }
      },
    });
    client.requestAccessToken({ prompt: "select_account" });
  };

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <div>
          <div className="auth-logo">13 <em>minutes</em></div>
          <div className="auth-tagline">{tagline.current}</div>
        </div>

        <div className="auth-divider" />

        {loading ? (
          <div className="auth-loading">
            <div className="auth-loading-ring" />
            <span className="auth-loading-text">Signing you in…</span>
          </div>
        ) : (
          <>
            <p className="auth-prompt">
              A quieter corner of the internet.<br />
              13 minutes. Then it ends.
            </p>

            <button
              className="auth-google-btn"
              onClick={handleGoogleSignIn}
              disabled={!scriptReady}
            >
              <svg width="18" height="18" viewBox="0 0 18 18">
                <path fill="#4285F4" d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 0 0 2.38-5.88c0-.57-.05-.66-.15-1.18z"/>
                <path fill="#34A853" d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2a4.8 4.8 0 0 1-7.18-2.54H1.83v2.07A8 8 0 0 0 8.98 17z"/>
                <path fill="#FBBC05" d="M4.5 10.52a4.8 4.8 0 0 1 0-3.04V5.41H1.83a8 8 0 0 0 0 7.18z"/>
                <path fill="#EA4335" d="M8.98 4.18c1.17 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 0 0 1.83 5.4L4.5 7.49a4.77 4.77 0 0 1 4.48-3.3z"/>
              </svg>
              Continue with Google
            </button>

            {error && <div className="auth-error">{error}</div>}

            <p className="auth-note">
              Your identity is verified once. After that, you're just a voice in the stream.
            </p>
          </>
        )}
      </div>
    </div>
  );
}

// ─── Timer ───────────────────────────────────────────────────────────────────
function Timer({ secondsLeft, totalSeconds }) {
  const radius = 13;
  const circumference = 2 * Math.PI * radius;
  const progress = (secondsLeft / totalSeconds) * circumference;
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const isCritical = secondsLeft < 120;

  return (
    <div className="timer-container">
      <div className={`timer-ring ${isCritical ? "timer-ring-critical" : ""}`}>
        <svg viewBox="0 0 32 32">
          <circle cx="16" cy="16" r={radius} className="timer-ring-bg" />
          <circle cx="16" cy="16" r={radius} className="timer-ring-progress"
            strokeDasharray={circumference} strokeDashoffset={circumference - progress} />
        </svg>
      </div>
      <span className={`timer-text ${isCritical ? "critical" : ""}`}>
        {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
      </span>
    </div>
  );
}

// ─── Post Card (stream view — no comments) ──────────────────────────────────
function PostCard({ post, onLike, onOpenDetail, onUserClick, onDelete, isLiked, likesExhausted }) {
  const likeDisabled = (likesExhausted && !isLiked) || post.user === "you";
  const isTruncated = post.text.length > 169;
  const displayText = isTruncated ? post.text.slice(0, 169) + "…" : post.text;
  const visibleComments = (post.comments || []).filter(c => !c.flagged || c.user === "you").length;

  return (
    <div className="post-card">
      <div className="post-header">
        <div>
          <span className="post-user clickable" onClick={(e) => { e.stopPropagation(); onUserClick(post.user); }}>{post.user}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span className="post-date">{formatDate(post.date)}</span>
          {post.user === "you" && (
            <button className="post-delete-btn" onClick={(e) => { e.stopPropagation(); onDelete(post.id); }} title="Delete thought">
              <TrashIcon />
            </button>
          )}
        </div>
      </div>
      <p className="post-text" onClick={() => onOpenDetail(post.id)}>
        {displayText}
        <span className="post-text-hint">
          {isTruncated ? "tap to expand" : visibleComments > 0 ? `${visibleComments} ${visibleComments === 1 ? "reply" : "replies"}` : "tap to reply"}
        </span>
      </p>
      <div className="post-actions">
        <button
          className={`post-action-btn ${isLiked ? "liked" : ""} ${likeDisabled ? "disabled-action" : ""}`}
          onClick={() => !likeDisabled && onLike(post.id)}
        >
          {likeDisabled && <span className="strike-line" />}
          <HeartIcon filled={isLiked} />
          {post.user === "you" && <span>{post.likes + (isLiked ? 1 : 0)}</span>}
        </button>
      </div>
    </div>
  );
}

// ─── Thought Detail (Twitter/X-style detail view) ────────────────────────────
function ThoughtDetail({ post, onBack, onLike, onComment, onDeletePost, onDeleteComment, onUserClick, isLiked, likesExhausted, canComment }) {
  const [commentText, setCommentText] = useState("");
  const postCommentsFull = (post.comments || []).length >= MAX_COMMENTS_PER_POST;
  const canAddComment = canComment && !postCommentsFull && post.user !== "you";
  const likeDisabled = (likesExhausted && !isLiked) || post.user === "you";
  const visibleComments = (post.comments || []).filter(c => !c.flagged || c.user === "you");

  const handleComment = () => {
    if (commentText.trim() && canAddComment) {
      onComment(post.id, commentText.trim());
      setCommentText("");
    }
  };

  return (
    <div className="detail-view">
      <button className="detail-back" onClick={onBack}>← Stream</button>
      <div className="detail-post">
        <div className="post-header">
          <div>
            <span className="post-user clickable" onClick={() => onUserClick(post.user)}>{post.user}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <span className="post-date">{formatDate(post.date)}</span>
            {post.user === "you" && (
              <button className="post-delete-btn" style={{ opacity: 1 }} onClick={() => { onDeletePost(post.id); onBack(); }} title="Delete thought">
                <TrashIcon />
              </button>
            )}
          </div>
        </div>
        <p className="detail-text">{post.text}</p>
        <div className="post-actions">
          <button
            className={`post-action-btn ${isLiked ? "liked" : ""} ${likeDisabled ? "disabled-action" : ""}`}
            onClick={() => !likeDisabled && onLike(post.id)}
          >
            {likeDisabled && <span className="strike-line" />}
            <HeartIcon filled={isLiked} />
            {post.user === "you" && <span>{post.likes + (isLiked ? 1 : 0)}</span>}
          </button>
        </div>
      </div>
      <div className="detail-replies-header">
        <span>{visibleComments.length}/{MAX_COMMENTS_PER_POST} replies</span>
      </div>
      <div className="detail-replies">
        {visibleComments.map((c, i) => (
          <div key={i} className="comment" style={{ animation: `postFadeIn 0.3s ease ${i * 0.05}s both` }}>
            <span className="comment-user clickable" onClick={() => onUserClick(c.user)}>{c.user}</span>
            <div className="comment-body">
              <span className="comment-text">{c.text}</span>
            </div>
            {c.user === "you" && (
              <button className="comment-delete" onClick={() => onDeleteComment(post.id, i)} title="Delete reply">
                <TrashIcon />
              </button>
            )}
          </div>
        ))}
      </div>
      {!postCommentsFull ? (
        <div className="detail-reply-input">
          <input
            className="comment-input"
            placeholder={post.user === "you" ? "Can't reply to your own thought" : canAddComment ? "Reply to this thought..." : "Your reply limit is reached"}
            value={commentText}
            onChange={e => setCommentText(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleComment()}
            disabled={!canAddComment}
            maxLength={169}
          />
          <button className="comment-submit" onClick={handleComment}
            disabled={!canAddComment || !commentText.trim()}>
            Reply
          </button>
        </div>
      ) : (
        <div className="detail-replies-full">This thought has reached 13 replies</div>
      )}
    </div>
  );
}

// ─── Time Up ─────────────────────────────────────────────────────────────────
// Seeded pseudo-random so dots are stable across re-renders
function mulberry32(seed) {
  return function() {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

function generateDots(seed = 42) {
  const rand = mulberry32(seed);
  const colors = [
    'rgba(212,165,116,VAL)',  // accent warm
    'rgba(180,140,200,VAL)',  // soft violet
    'rgba(130,180,200,VAL)',  // dusty blue
    'rgba(200,170,140,VAL)',  // sand
    'rgba(160,200,170,VAL)',  // sage
    'rgba(220,200,180,VAL)',  // cream
  ];

  // Free-floating ambient dots (60)
  const ambient = Array.from({ length: 60 }, (_, i) => {
    const size = 4 + rand() * 120;
    const color = colors[Math.floor(rand() * colors.length)];
    const oa = 0.04 + rand() * 0.1;
    const ob = 0.12 + rand() * 0.22;
    return {
      id: `a${i}`,
      size,
      color: color.replace('VAL', '1'),
      sx: `${rand() * 100}vw`,
      sy: `${rand() * 100}vh`,
      fl: `${10 + rand() * 20}s`,
      fd: `${rand() * 8}s`,
      pl: `${5 + rand() * 10}s`,
      pd: `${rand() * 6}s`,
      dl: `${25 + rand() * 30}s`,
      dd: `${rand() * 15}s`,
      fy:  `${-20 - rand() * 40}px`,
      fx:  `${(rand() - 0.5) * 40}px`,
      fy2: `${10 + rand() * 30}px`,
      fx2: `${(rand() - 0.5) * 50}px`,
      fy3: `${-10 - rand() * 20}px`,
      fx3: `${(rand() - 0.5) * 60}px`,
      dx1: `${(rand() - 0.5) * 12}vw`,
      dy1: `${(rand() - 0.5) * 8}vh`,
      dx2: `${(rand() - 0.5) * 10}vw`,
      dy2: `${(rand() - 0.5) * 10}vh`,
      dx3: `${(rand() - 0.5) * 14}vw`,
      dy3: `${(rand() - 0.5) * 6}vh`,
      oa, ob,
      ps: `${1.1 + rand() * 0.5}`,
    };
  });

  // Orbit groups (3 rings × 12 dots each)
  const orbits = [
    { os: '70s', r: 160, count: 12, seed: rand },
    { os: '110s', r: 260, count: 10, seed: rand },
    { os: '160s', r: 380, count: 8,  seed: rand },
  ].map((ring, ri) => ({
    ...ring,
    id: `ring${ri}`,
    dots: Array.from({ length: ring.count }, (_, di) => {
      const angle = (di / ring.count) * 360;
      const orRadius = ring.r + (rand() - 0.5) * 40;
      const size = 3 + rand() * 18;
      const color = colors[Math.floor(rand() * colors.length)];
      return {
        id: `o${ri}_${di}`,
        angle,
        or: `${orRadius}px`,
        size,
        color: color.replace('VAL', '1'),
        op: `${3 + rand() * 5}s`,
        opd: `${rand() * 4}s`,
      };
    }),
  }));

  return { ambient, orbits };
}

const DOT_DATA = generateDots(42);

function TimeUpScreen() {
  return (
    <>
      {/* Phase 1: the current app UI dissolves */}
      <div className="dissolve-wrapper" />

      {/* Phase 2: particle canvas fades in */}
      <div className="timeup-overlay">
        <div className="timeup-canvas">
          {/* Ambient floating dots */}
          {DOT_DATA.ambient.map(d => (
            <div
              key={d.id}
              className="td"
              style={{
                width: d.size, height: d.size,
                '--dot-color': d.color,
                '--sx': d.sx, '--sy': d.sy,
                '--fl': d.fl, '--fd': d.fd,
                '--pl': d.pl, '--pd': d.pd,
                '--dl': d.dl, '--dd': d.dd,
                '--fy': d.fy, '--fx': d.fx,
                '--fy2': d.fy2, '--fx2': d.fx2,
                '--fy3': d.fy3, '--fx3': d.fx3,
                '--dx1': d.dx1, '--dy1': d.dy1,
                '--dx2': d.dx2, '--dy2': d.dy2,
                '--dx3': d.dx3, '--dy3': d.dy3,
                '--oa': d.oa, '--ob': d.ob, '--ps': d.ps,
                left: d.sx, top: d.sy,
              }}
            />
          ))}

          {/* Orbiting rings */}
          {DOT_DATA.orbits.map(ring => (
            <div key={ring.id} className="td-orbit-group" style={{ '--os': ring.os }}>
              {ring.dots.map(dot => (
                <div
                  key={dot.id}
                  className="td-orbit-dot"
                  style={{
                    width: dot.size, height: dot.size,
                    marginLeft: -dot.size / 2,
                    marginTop: -dot.size / 2,
                    '--dot-color': dot.color,
                    '--or': dot.or,
                    '--op': dot.op,
                    '--opd': dot.opd,
                    transform: `rotate(${dot.angle}deg) translate(${dot.or}, 0px)`,
                  }}
                />
              ))}
            </div>
          ))}
        </div>

        <div className="timeup-text-wrap">
          <div className="timeup-text">See you <em>tomorrow</em></div>
          <div className="timeup-sub">Your 13 minutes are up. The world will wait.</div>
        </div>
      </div>
    </>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [phase, setPhase] = useState("auth");
  const [authUser, setAuthUser] = useState(null);
  const [allPosts, setAllPosts] = useState(() => generatePosts());
  const [view, setView] = useState("stream");
  const [secondsLeft, setSecondsLeft] = useState(MAX_SECONDS);
  const [likedPosts, setLikedPosts] = useState(new Set());
  const [commentCount, setCommentCount] = useState(0);
  const [postCount, setPostCount] = useState(0);
  const [composeText, setComposeText] = useState("");
  const [hasNewPosts, setHasNewPosts] = useState(false);
  const [pendingPosts, setPendingPosts] = useState([]);
  const [streamPosts, setStreamPosts] = useState([]);
  const [profileUser, setProfileUser] = useState(null);
  const [detailPostId, setDetailPostId] = useState(null);
  const [detailClosing, setDetailClosing] = useState(false);
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);
  const newPostTimerRef = useRef(null);
  const tagline = useRef(TAGLINES[Math.floor(Math.random() * TAGLINES.length)]);
  const splashCta = useRef(SPLASH_CTAS[Math.floor(Math.random() * SPLASH_CTAS.length)]);
  const streamScrollRef = useRef(0);

  useEffect(() => {
    if (phase === "app" && streamPosts.length === 0) {
      setStreamPosts(rankPosts(allPosts, likedPosts, allPosts));
    }
  }, [phase]);

  useEffect(() => {
    if (phase === "app") {
      timerRef.current = setInterval(() => {
        setSecondsLeft(prev => {
          if (prev <= 1) { clearInterval(timerRef.current); setPhase("timeup"); return 0; }
          return prev - 1;
        });
      }, 1000);

      const newThoughts = [
        "Just realized that the best conversations happen when both people are actually listening.",
        "Simplicity is the ultimate sophistication. Still learning this every day.",
        "There's a particular quality to morning light that makes everything feel possible.",
        "The space between notes is what makes music. The space between words is what makes meaning.",
        "Took a different route today. Found a bookshop I never knew existed three blocks from home.",
        "Not all silence is empty. Some of it is very full.",
        "The most radical thing you can do today is pay attention to one thing at a time.",
      ];

      const scheduleNewPost = () => {
        const delay = 45000 + Math.random() * 45000;
        newPostTimerRef.current = setTimeout(() => {
          setPendingPosts(prev => [...prev, {
            id: `new-${Date.now()}`,
            user: SAMPLE_USERS[Math.floor(Math.random() * SAMPLE_USERS.length)],
            text: newThoughts[Math.floor(Math.random() * newThoughts.length)],
            topic: TOPICS[Math.floor(Math.random() * TOPICS.length)],
            date: new Date(),
            likes: Math.floor(Math.random() * 20),
            comments: [],
          }]);
          setHasNewPosts(true);
          scheduleNewPost();
        }, delay);
      };
      scheduleNewPost();

      return () => { clearInterval(timerRef.current); clearTimeout(newPostTimerRef.current); };
    }
  }, [phase]);

  // Restore stream scroll when returning to stream view
  useEffect(() => {
    if (view === "stream") {
      const t = setTimeout(() => {
        window.scrollTo({ top: streamScrollRef.current, behavior: "instant" });
      }, 50);
      return () => clearTimeout(t);
    }
  }, [view]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleOpenDetail = (postId) => {
    // Save current stream scroll before opening detail panel
    streamScrollRef.current = window.scrollY;
    setDetailPostId(postId);
    setDetailClosing(false);
  };

  // restoreScroll=true when going back to stream; false when navigating to another tab
  const handleCloseDetail = (restoreScroll = true) => {
    const savedScroll = streamScrollRef.current;
    setDetailClosing(true);
    setTimeout(() => {
      setDetailPostId(null);
      setDetailClosing(false);
      if (restoreScroll) {
        setTimeout(() => {
          window.scrollTo({ top: savedScroll, behavior: "instant" });
        }, 50);
      }
    }, 320);
  };

  const handleLike = (postId) => {
    setLikedPosts(prev => {
      const next = new Set(prev);
      if (next.has(postId)) { next.delete(postId); return next; }
      if (next.size >= MAX_LIKES_PER_DAY) return prev;
      next.add(postId);
      return next;
    });
  };

  const handleComment = (postId, text) => {
    if (commentCount >= MAX_COMMENTS_PER_DAY) return;
    const flagged = containsProfanity(text);
    if (flagged) {
      showToast("Your reply contains restricted language. It will only be visible to you.");
    }
    const updatePost = p =>
      p.id === postId && (p.comments || []).length < MAX_COMMENTS_PER_POST
        ? { ...p, comments: [...(p.comments || []), { user: "you", text, flagged }] }
        : p;
    setAllPosts(prev => prev.map(updatePost));
    setStreamPosts(prev => prev.map(updatePost));
    setCommentCount(prev => prev + 1);
  };

  const handleDeletePost = (postId) => {
    setAllPosts(prev => prev.filter(p => p.id !== postId));
    setStreamPosts(prev => prev.filter(p => p.id !== postId));
    setPostCount(prev => Math.max(0, prev - 1));
  };

  const handleDeleteComment = (postId, commentIndex) => {
    const updatePost = p => {
      if (p.id !== postId) return p;
      const newComments = (p.comments || []).filter((_, i) => i !== commentIndex);
      return { ...p, comments: newComments };
    };
    setAllPosts(prev => prev.map(updatePost));
    setStreamPosts(prev => prev.map(updatePost));
    setCommentCount(prev => Math.max(0, prev - 1));
  };

  const handlePost = () => {
    const readableLen = composeText.replace(/\s/g, "").length;
    if (readableLen < 13 || postCount >= MAX_POSTS_PER_DAY) return;
    const flagged = containsProfanity(composeText);
    if (flagged) {
      showToast("Your thought contains restricted language. It will only be visible to you.");
    }
    const newPost = {
      id: `my-${Date.now()}`,
      user: "you",
      text: composeText.trim(),
      topic: TOPICS[Math.floor(Math.random() * TOPICS.length)],
      date: new Date(),
      likes: 0,
      comments: [],
      flagged,
    };
    setAllPosts(prev => [newPost, ...prev]);
    setStreamPosts(prev => [newPost, ...prev]);
    setComposeText("");
    setPostCount(prev => prev + 1);
    setView("stream");
  };

  const handleRefresh = () => {
    const merged = pendingPosts.length > 0 ? [...pendingPosts, ...allPosts] : allPosts;
    if (pendingPosts.length > 0) setAllPosts(merged);
    setStreamPosts(rankPosts(merged, likedPosts, merged));
    setPendingPosts([]);
    setHasNewPosts(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUserClick = (username) => {
    setProfileUser(username);
    setView("profile");
    handleCloseDetail(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const likedPostsList = allPosts.filter(p => likedPosts.has(p.id));

  // Profile data
  const profileThoughts = profileUser ? allPosts.filter(p => p.user === profileUser) : [];
  const profileReplies = profileUser ? allPosts.flatMap(p =>
    (p.comments || [])
      .filter(c => c.user === profileUser)
      .map(c => ({ comment: c.text, onPost: p.text.slice(0, 80), postUser: p.user }))
  ) : [];

  const THIRTEEN_DAYS_MS = 13 * 24 * 60 * 60 * 1000;
  const now = Date.now();

  const visibleStream = streamPosts.filter(p =>
    (!p.flagged || p.user === "you") && (now - new Date(p.date).getTime() <= THIRTEEN_DAYS_MS)
  );

  const currentPosts = view === "profile" ? profileThoughts
    : view === "liked" ? likedPostsList
    : visibleStream;

  const detailPost = detailPostId ? allPosts.find(p => p.id === detailPostId) || streamPosts.find(p => p.id === detailPostId) : null;

  const likesExhausted = likedPosts.size >= MAX_LIKES_PER_DAY;

  const handleAuth = (user) => {
    setAuthUser(user);
    setPhase("splash");
  };

  if (phase === "auth") {
    return (
      <div className="app-container">
        <style>{css}</style>
        <GoogleAuthScreen onAuth={handleAuth} />
      </div>
    );
  }

  if (phase === "splash") {
    return (
      <div className="app-container">
        <style>{css}</style>
        <div className="splash-screen">
          <div className="splash-title">13 <em>minutes</em></div>
          <div className="splash-tagline">{tagline.current}</div>
          <button className="splash-enter" onClick={() => setPhase("app")}>{splashCta.current}</button>
        </div>
      </div>
    );
  }

  if (phase === "timeup") {
    return (
      <div className="app-container">
        <style>{css}</style>
        <TimeUpScreen />
      </div>
    );
  }

  return (
    <div className="app-container">
      <style>{css}</style>

      <div className="fixed-top">
        <div className="header">
          <div className="header-inner">
            <div className="logo">13 <em>minutes</em></div>
            <div className="header-right" style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              {authUser && (
                <div className="auth-user-bar" title={authUser.email}>
                  {authUser.picture
                    ? <img src={authUser.picture} alt="" className="auth-user-avatar" referrerPolicy="no-referrer" />
                    : <div className="auth-user-avatar-placeholder">{authUser.name?.[0] || "?"}</div>
                  }
                  <span style={{ maxWidth: "80px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {authUser.name?.split(" ")[0] || authUser.email}
                  </span>
                </div>
              )}
              <Timer secondsLeft={secondsLeft} totalSeconds={MAX_SECONDS} />
            </div>
          </div>
        </div>

        <div className="nav-section">
          <div className="nav-tabs">
            <button className={`nav-tab ${view === "stream" ? "active" : ""}`} onClick={() => { handleCloseDetail(); setView("stream"); }}>Stream</button>
            <button className={`nav-tab ${view === "think" ? "active" : ""}`} onClick={() => { if (view === "stream") streamScrollRef.current = window.scrollY; handleCloseDetail(false); setView("think"); }}>Think</button>
            <button className={`nav-tab ${view === "liked" ? "active" : ""}`} onClick={() => { if (view === "stream") streamScrollRef.current = window.scrollY; handleCloseDetail(false); setView("liked"); }}>Loved</button>
          </div>

          <div className="limits-bar">
            <span className="limit-label">today:</span>
            <div className={`limit-badge ${postCount >= MAX_POSTS_PER_DAY ? "exhausted" : ""}`}>
              thoughts <span>{postCount}/{MAX_POSTS_PER_DAY}</span>
            </div>
            <div className={`limit-badge ${commentCount >= MAX_COMMENTS_PER_DAY ? "exhausted" : ""}`}>
              replies <span>{commentCount}/{MAX_COMMENTS_PER_DAY}</span>
            </div>
            <div className={`limit-badge ${likesExhausted ? "exhausted" : ""}`}>
              loves <span>{likedPosts.size}/{MAX_LIKES_PER_DAY}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed-top-spacer" />

      {hasNewPosts && view === "stream" && (
        <button className="new-posts-btn" onClick={handleRefresh}>
          <span className="dot" /> New thoughts available
        </button>
      )}

      <div className="feed-container">
        {view === "stream" && (
          <div style={{ display: "flex", justifyContent: "center", padding: "1rem 0 0" }}>
            <button className="refresh-btn-static" onClick={handleRefresh}>
              <RefreshIcon /> Refresh stream
            </button>
          </div>
        )}

        {view === "think" ? (
          <div className="compose-area">
            <textarea
              className="compose-textarea"
              placeholder="What are your thoughts?"
              value={composeText}
              onChange={e => setComposeText(e.target.value.slice(0, 1300))}
              maxLength={1300}
            />
            <div className="compose-hint">min. 13 readable characters — spaces don't count</div>
            <div className="compose-footer">
              <span className="compose-counter">{(() => { const r = composeText.replace(/\s/g, "").length; return `${r} readable · ${composeText.length}/1300 total`; })()}</span>
              <button className="compose-btn" disabled={composeText.replace(/\s/g, "").length < 13 || postCount >= MAX_POSTS_PER_DAY}
                onClick={handlePost}>
                {postCount >= MAX_POSTS_PER_DAY ? "Limit reached" : composeText.replace(/\s/g, "").length > 0 && composeText.replace(/\s/g, "").length < 13 ? `${13 - composeText.replace(/\s/g, "").length} more` : "Think"}
              </button>
            </div>
          </div>
        ) : view === "profile" ? (
          <>
            <div className="profile-header">
              <button className="profile-back" onClick={() => { setProfileUser(null); setView("stream"); }}>← Back</button>
              <span className="profile-name">{profileUser}</span>
            </div>
            <div className="profile-section-label">THOUGHTS ({profileThoughts.length})</div>
            {profileThoughts.length === 0 ? (
              <div className="empty-state">No thoughts yet</div>
            ) : (
              profileThoughts.map(post => {
                const isExpired = now - new Date(post.date).getTime() > THIRTEEN_DAYS_MS;
                return (
                  <div key={post.id} style={{ position: "relative" }}>
                    {isExpired && profileUser === "you" && (
                      <div className="invisible-badge">invisible to others</div>
                    )}
                    <PostCard
                      post={post}
                      onLike={handleLike}
                      onOpenDetail={handleOpenDetail}
                      onUserClick={handleUserClick}
                      onDelete={handleDeletePost}
                      isLiked={likedPosts.has(post.id)}
                      likesExhausted={likesExhausted}
                    />
                  </div>
                );
              })
            )}
            <div className="profile-section-label">REPLIES ({profileReplies.length})</div>
            {profileReplies.length === 0 ? (
              <div className="empty-state">No replies yet</div>
            ) : (
              profileReplies.map((r, i) => (
                <div key={i} className="profile-reply">
                  <div className="profile-reply-context">replying to {r.postUser}: "{r.onPost}…"</div>
                  <div className="profile-reply-text">{r.comment}</div>
                </div>
              ))
            )}
          </>
        ) : currentPosts.length === 0 ? (
          <div className="empty-state">
            {view === "liked" ? "No loved thoughts yet" : "The stream is quiet"}
          </div>
        ) : (
          currentPosts.map(post => (
            <PostCard
              key={post.id}
              post={post}
              onLike={handleLike}
              onOpenDetail={handleOpenDetail}
              onUserClick={handleUserClick}
              onDelete={handleDeletePost}
              isLiked={likedPosts.has(post.id)}
              likesExhausted={likesExhausted}
            />
          ))
        )}
        <div style={{ height: "4rem" }} />
      </div>

      {/* Twitter/X-style slide-over detail panel */}
      <div className={`stream-dimmer ${detailPostId ? "active" : ""}`} onClick={handleCloseDetail} />
      <div className={`detail-panel ${detailPostId && !detailClosing ? "open" : ""} ${detailClosing ? "closing" : ""}`}>
        {/* Slim back-button bar — nav tabs above are always visible */}
        <div className="detail-fixed-header">
          <div className="detail-header-inner">
            <button className="detail-header-back" onClick={handleCloseDetail} aria-label="Back to stream">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                <path d="M19 12H5M12 5l-7 7 7 7"/>
              </svg>
              <span>Back to stream</span>
            </button>
          </div>
        </div>
        {detailPost && (
          <ThoughtDetail
            post={detailPost}
            onBack={handleCloseDetail}
            onLike={handleLike}
            onComment={handleComment}
            onDeletePost={handleDeletePost}
            onDeleteComment={handleDeleteComment}
            onUserClick={handleUserClick}
            isLiked={likedPosts.has(detailPost.id)}
            likesExhausted={likesExhausted}
            canComment={commentCount < MAX_COMMENTS_PER_DAY}
          />
        )}
      </div>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
