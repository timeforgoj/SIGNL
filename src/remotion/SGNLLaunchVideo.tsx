import type { CSSProperties, ReactNode } from "react";
import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  Archive,
  BadgeCheck,
  BarChart3,
  Check,
  Disc3,
  Download,
  Flame,
  Heart,
  MessageCircle,
  Music2,
  Play,
  Radio,
  Search,
  Send,
  Share2,
  Sparkles,
  Swords,
  Trophy,
  Users,
} from "lucide-react";

// Render from the repo root with:
// npm run video        - opens Remotion Studio
// npm run video:still  - renders a quick still frame
// npm run video:render - renders out/sgnl-launch.mp4

const FPS = 30;
const SCENE = 180;

type Rarity = "Standard" | "Rare" | "Ultra Rare";

type Song = {
  title: string;
  artist: string;
  album: string;
  submitter: string;
  genre: string[];
  prompt: string;
  rarity: Rarity;
  reason: string;
  palette: [string, string, string];
  stats: string;
};

const songs: Song[] = [
  {
    title: "Midnight Signal",
    artist: "Noa Vale",
    album: "Room Tone",
    submitter: "You",
    genre: ["indie pop", "late night"],
    prompt: "The song I kept replaying after midnight.",
    rarity: "Ultra Rare",
    reason: "new release + smaller artist",
    palette: ["#a7f3ff", "#6d5bff", "#fd70a6"],
    stats: "18k monthly listeners",
  },
  {
    title: "Glass Hearts",
    artist: "Mira North",
    album: "Soft Static",
    submitter: "Avery",
    genre: ["alt r&b", "glossy"],
    prompt: "Best song for walking home in the rain.",
    rarity: "Rare",
    reason: "least-streamed in the pack",
    palette: ["#f8d66d", "#ff6e7f", "#7f5cff"],
    stats: "112k streams",
  },
  {
    title: "Velvet Radio",
    artist: "Poolhouse",
    album: "FM Blue",
    submitter: "Riley",
    genre: ["dance", "sunset"],
    prompt: "Friday night opener.",
    rarity: "Standard",
    reason: "group favorite",
    palette: ["#77f0a8", "#22b3ff", "#10233f"],
    stats: "2.4m streams",
  },
  {
    title: "Sleepwalker",
    artist: "June Circuit",
    album: "Low Battery",
    submitter: "Sam",
    genre: ["synth", "hazy"],
    prompt: "Bedroom pop sleeper pick.",
    rarity: "Rare",
    reason: "smaller artist signal",
    palette: ["#ffd4ec", "#9d7aff", "#121527"],
    stats: "48k monthly listeners",
  },
  {
    title: "Golden Hour Exit",
    artist: "The Kites",
    album: "Southbound",
    submitter: "Jordan",
    genre: ["folk", "warm"],
    prompt: "Road trip anthem.",
    rarity: "Standard",
    reason: "steady stream count",
    palette: ["#ffe08a", "#fb8b4b", "#29221b"],
    stats: "1.1m streams",
  },
  {
    title: "Static Bloom",
    artist: "Luna Rooms",
    album: "Bloom Theory",
    submitter: "Taylor",
    genre: ["dream pop", "bright"],
    prompt: "Most cinematic chorus.",
    rarity: "Ultra Rare",
    reason: "released this week",
    palette: ["#bbf7d0", "#67e8f9", "#f0abfc"],
    stats: "day-one discovery",
  },
];

const members = ["Avery", "Riley", "Sam", "Jordan", "Taylor", "You"];

const stage: CSSProperties = {
  background:
    "radial-gradient(circle at 18% 12%, rgba(255, 45, 85, 0.24), transparent 26%), radial-gradient(circle at 82% 16%, rgba(0, 199, 190, 0.18), transparent 28%), radial-gradient(circle at 55% 86%, rgba(118, 86, 255, 0.26), transparent 30%), linear-gradient(135deg, #08090d 0%, #11131a 48%, #0b0b10 100%)",
  color: "#f8f7fb",
  fontFamily:
    'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  overflow: "hidden",
};

export const SGNLLaunchVideo = () => {
  return (
    <AbsoluteFill style={stage}>
      <AmbientBackground />
      <Sequence from={0} durationInFrames={SCENE + 30} premountFor={30}>
        <OpeningHero />
      </Sequence>
      <Sequence from={SCENE - 20} durationInFrames={SCENE + 40} premountFor={30}>
        <SubmitFlow />
      </Sequence>
      <Sequence from={SCENE * 2 - 20} durationInFrames={SCENE + 40} premountFor={30}>
        <FridayPackDrop />
      </Sequence>
      <Sequence from={SCENE * 3 - 20} durationInFrames={SCENE + 40} premountFor={30}>
        <CardDetail />
      </Sequence>
      <Sequence from={SCENE * 4 - 20} durationInFrames={SCENE + 40} premountFor={30}>
        <SocialActions />
      </Sequence>
      <Sequence from={SCENE * 5 - 20} durationInFrames={SCENE + 40} premountFor={30}>
        <RaritySystem />
      </Sequence>
      <Sequence from={SCENE * 6 - 20} durationInFrames={SCENE + 40} premountFor={30}>
        <BinderArchive />
      </Sequence>
      <Sequence from={SCENE * 7 - 20} durationInFrames={SCENE + 40} premountFor={30}>
        <ChallengeTeaser />
      </Sequence>
      <Sequence from={SCENE * 8 - 20} durationInFrames={SCENE + 20} premountFor={30}>
        <ClosingCta />
      </Sequence>
    </AbsoluteFill>
  );
};

function OpeningHero() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logo = spring({ frame, fps, config: { damping: 17, stiffness: 70 } });
  const phone = spring({ frame: frame - 28, fps, config: { damping: 18, stiffness: 84 } });

  return (
    <Scene camera={ease(frame, 0, 110, [1.04, 1])}>
      <div style={{ ...copyBlock, left: 130, top: 205, width: 800 }}>
        <SgnlLogo scale={logo} />
        <h1 style={{ ...headline, fontSize: 82, marginTop: 36 }}>
          Your weekly song, turned into a card.
        </h1>
        <p style={bodyCopy}>
          SGNL makes the group chat's favorite repeat feel collectible, playable, and worth opening every Friday.
        </p>
      </div>
      <PhoneMockup x={1110} y={96} rotate={-3} progress={phone} mode="home" />
      <FloatingSong song={songs[1]} x={930} y={650} rotate={-10} delay={46} />
      <FloatingSong song={songs[5]} x={1488} y={160} rotate={9} delay={62} />
    </Scene>
  );
}

function SubmitFlow() {
  const frame = useCurrentFrame();

  return (
    <Scene camera={ease(frame, 0, 130, [1.02, 1])}>
      <PhoneMockup x={160} y={96} rotate={2} progress={ease(frame, 10, 54)} mode="submit" />
      <SceneCopy
        kicker="Submit flow"
        title="Search, choose, and lock the track that defined your week."
        body="One song per person keeps the pack clean. SGNL turns a tiny Friday habit into a ritual."
        align="right"
      />
      <Callout x={1018} y={340} delay={36} icon={<Search size={30} />}>
        Search by song, artist, or album
      </Callout>
      <Callout x={1094} y={462} delay={78} icon={<Check size={30} />}>
        Select Midnight Signal
      </Callout>
      <Callout x={1018} y={584} delay={118} icon={<Send size={30} />}>
        Submit to Velvet Collective
      </Callout>
    </Scene>
  );
}

function FridayPackDrop() {
  const frame = useCurrentFrame();
  const open = ease(frame, 72, 56);
  const reveal = ease(frame, 112, 58);
  const flash = interpolate(frame, [105, 124, 146], [0, 0.68, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <Scene camera={ease(frame, 0, 138, [1, 1.035])}>
      <SceneCopy
        kicker="Friday pack drop"
        title="A sealed group pack opens for everyone at once."
        body="The drop builds suspense, then reveals every submission as an original SGNL card."
      />
      <Pack x={1010} y={180} open={open} />
      <div style={{ position: "absolute", left: 820, top: 174, width: 790, height: 660 }}>
        {songs.slice(0, 6).map((song, index) => (
          <div
            key={song.title}
            style={{
              position: "absolute",
              left: 110 + (index % 3) * 185,
              top: 190 + Math.floor(index / 3) * 210,
              opacity: reveal,
              transform: `translateY(${interpolate(reveal, [0, 1], [90, 0])}px) rotate(${[-9, 4, 11, -4, 7, -10][index]}deg) scale(${interpolate(reveal, [0, 1], [0.86, 1])})`,
            }}
          >
            <SongCard song={song} size="mini" />
          </div>
        ))}
      </div>
      <MemberStrip progress={ease(frame, 20, 54)} />
      <AbsoluteFill style={{ background: "#ffeec5", opacity: flash, mixBlendMode: "screen" }} />
    </Scene>
  );
}

function CardDetail() {
  const frame = useCurrentFrame();
  const song = songs[0];

  return (
    <Scene camera={ease(frame, 0, 130, [1.04, 1])}>
      <div style={{ position: "absolute", left: 154, top: 102 }}>
        <SongCard song={song} size="hero" detailed progress={ease(frame, 12, 64)} />
      </div>
      <SceneCopy
        kicker="Card detail"
        title="Album art forward. Song context included."
        body="Each card carries the title, artist, album, rarity, genre tags, vibe prompt, and a preview strip."
        align="right"
      />
      <DetailPanel song={song} progress={ease(frame, 52, 74)} />
    </Scene>
  );
}

function SocialActions() {
  const frame = useCurrentFrame();

  return (
    <Scene camera={ease(frame, 0, 120, [1.03, 1])}>
      <PhoneMockup x={172} y={96} rotate={-2} progress={ease(frame, 0, 48)} mode="social" />
      <SceneCopy
        kicker="Social actions"
        title="Like the card, share the moment, export the playlist."
        body="SGNL belongs in the group chat, Stories, and the streaming queue without copying any platform's UI."
        align="right"
      />
      <ActionButtons x={1014} y={392} progress={ease(frame, 52, 78)} />
      <ExportPill delay={128} />
    </Scene>
  );
}

function RaritySystem() {
  const frame = useCurrentFrame();

  return (
    <Scene camera={ease(frame, 0, 130, [1.01, 1.04])}>
      <SceneCopy
        kicker="Rarity system"
        title="Standard, Rare, and Ultra Rare make discovery feel playable."
        body="Rarity is based on music signals: least-streamed songs, smaller artists, and tracks released recently."
      />
      <div style={{ position: "absolute", left: 820, top: 160, width: 790 }}>
        {[
          ["Standard", "Familiar songs and group favorites", "2.4m streams"],
          ["Rare", "Least-streamed pick in the group pack", "112k streams"],
          ["Ultra Rare", "Smaller artist or newly released track", "day-one discovery"],
        ].map(([label, description, stat], index) => {
          const progress = ease(frame, 28 + index * 30, 54);
          return (
            <RarityRow
              key={label}
              rarity={label as Rarity}
              description={description}
              stat={stat}
              progress={progress}
            />
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 202, top: 680 }}>
        <SongCard song={songs[5]} size="small" detailed={false} progress={ease(frame, 104, 52)} />
      </div>
    </Scene>
  );
}

function BinderArchive() {
  const frame = useCurrentFrame();

  return (
    <Scene camera={ease(frame, 0, 126, [1.04, 1])}>
      <SceneCopy
        kicker="Binder and archive"
        title="Keep your own repeats and the full group history."
        body="The binder turns every week into a browsable music diary: your cards, group packs, and seasonal sets."
      />
      <BinderGrid x={780} y={126} progress={ease(frame, 20, 86)} />
      <StatsDock progress={ease(frame, 92, 54)} />
    </Scene>
  );
}

function ChallengeTeaser() {
  const frame = useCurrentFrame();
  const clash = spring({ frame: frame - 92, fps: FPS, config: { damping: 13, stiffness: 130 } });

  return (
    <Scene camera={ease(frame, 0, 130, [1.02, 1])}>
      <SceneCopy
        kicker="Coming next"
        title="Card battles, weekly rankings, and badges."
        body="Challenge prompts turn cards into playful debates: best opener, deepest cut, most replayable hook."
      />
      <div style={{ position: "absolute", left: 790, top: 132, width: 830, height: 690 }}>
        <BattleCard song={songs[4]} side="left" delay={24} />
        <BattleCard song={songs[2]} side="right" delay={44} />
        <div
          style={{
            position: "absolute",
            left: 345,
            top: 230,
            width: 132,
            height: 132,
            borderRadius: 999,
            background: "linear-gradient(135deg, #fff0a6, #ff2d55 58%, #7c5cff)",
            display: "grid",
            placeItems: "center",
            color: "#090a10",
            boxShadow: "0 28px 100px rgba(255,45,85,0.45)",
            opacity: clamp(clash),
            transform: `scale(${interpolate(clamp(clash), [0, 1], [0.55, 1])}) rotate(${interpolate(clamp(clash), [0, 1], [-24, 0])}deg)`,
          }}
        >
          <Swords size={60} />
        </div>
        <Leaderboard progress={ease(frame, 118, 52)} />
      </div>
    </Scene>
  );
}

function ClosingCta() {
  const frame = useCurrentFrame();
  const mark = spring({ frame: frame - 16, fps: FPS, config: { damping: 16, stiffness: 72 } });

  return (
    <Scene camera={ease(frame, 0, 120, [1.06, 1])}>
      <AbsoluteFill style={{ display: "grid", placeItems: "center", textAlign: "center" }}>
        <div style={{ opacity: ease(frame, 0, 46), transform: `scale(${interpolate(clamp(mark), [0, 1], [0.9, 1])})` }}>
          <SgnlLogo scale={1} centered />
          <h2 style={{ ...headline, fontSize: 74, marginTop: 44 }}>
            SGNL. Drop your repeat every Friday.
          </h2>
          <p style={{ ...bodyCopy, width: 760, margin: "26px auto 0" }}>
            Submit. Open. Collect. Challenge.
          </p>
        </div>
      </AbsoluteFill>
    </Scene>
  );
}

function PhoneMockup({
  x,
  y,
  rotate,
  progress,
  mode,
}: {
  x: number;
  y: number;
  rotate: number;
  progress: number;
  mode: "home" | "submit" | "social";
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 418,
        height: 846,
        borderRadius: 58,
        padding: 15,
        background: "linear-gradient(145deg, #383943, #07080d 58%, #1b1e27)",
        boxShadow: "0 46px 150px rgba(0,0,0,0.55)",
        opacity: progress,
        transform: `translateY(${interpolate(progress, [0, 1], [70, 0])}px) rotate(${rotate}deg) scale(${interpolate(progress, [0, 1], [0.94, 1])})`,
      }}
    >
      <div
        style={{
          height: "100%",
          borderRadius: 44,
          overflow: "hidden",
          background: "linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02)), #101116",
          border: "1px solid rgba(255,255,255,0.08)",
          padding: 24,
        }}
      >
        <PhoneStatus />
        {mode === "home" && <PhoneHome />}
        {mode === "submit" && <PhoneSubmit />}
        {mode === "social" && <PhoneSocial />}
      </div>
    </div>
  );
}

function PhoneStatus() {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 16, fontWeight: 800 }}>
      <span>9:41</span>
      <span style={{ color: "#ff4b72" }}>SGNL</span>
      <Radio size={18} />
    </div>
  );
}

function PhoneHome() {
  return (
    <>
      <div style={{ marginTop: 38 }}>
        <div style={{ fontSize: 16, color: "#a2a6b3" }}>Velvet Collective</div>
        <h2 style={{ margin: "8px 0 0", fontSize: 34, lineHeight: 1 }}>Friday Pack</h2>
      </div>
      <div style={{ marginTop: 24 }}>
        <Pack small open={0.14} x={0} y={0} />
      </div>
      <div style={phoneGlass}>
        <span style={{ color: "#a2a6b3", fontSize: 15 }}>Opens in</span>
        <strong style={{ display: "block", fontSize: 35, marginTop: 6 }}>04 : 12 : 09</strong>
      </div>
      <div style={{ marginTop: 18, display: "grid", gap: 10 }}>
        {members.map((member, index) => (
          <MemberLine key={member} name={member} index={index} ready={index !== 3} />
        ))}
      </div>
    </>
  );
}

function PhoneSubmit() {
  return (
    <>
      <h2 style={{ margin: "38px 0 8px", fontSize: 30 }}>Submit your repeat</h2>
      <p style={{ margin: 0, color: "#a2a6b3", fontSize: 16 }}>Week 24 closes Thursday night.</p>
      <div style={searchBox}>
        <Search size={20} color="#a2a6b3" />
        <span>midnight signal</span>
      </div>
      <div style={{ marginTop: 20, display: "grid", gap: 14 }}>
        {songs.slice(0, 4).map((song, index) => (
          <div key={song.title} style={resultRow(index === 0)}>
            <AlbumArt song={song} size={54} />
            <div style={{ flex: 1 }}>
              <strong style={{ display: "block", fontSize: 16 }}>{song.title}</strong>
              <span style={{ color: "#a2a6b3", fontSize: 13 }}>{song.artist}</span>
            </div>
            {index === 0 ? <Check size={23} color="#7ef1bd" /> : <Play size={19} color="#a2a6b3" />}
          </div>
        ))}
      </div>
      <button style={submitButton}>Submit to pack</button>
    </>
  );
}

function PhoneSocial() {
  return (
    <>
      <h2 style={{ margin: "34px 0 18px", fontSize: 30 }}>Your card is live</h2>
      <SongCard song={songs[0]} size="phone" />
      <div style={{ marginTop: 18 }}>
        <ActionButtons compact progress={1} x={0} y={0} />
      </div>
    </>
  );
}

function SongCard({
  song,
  size = "small",
  detailed = false,
  progress = 1,
}: {
  song: Song;
  size?: "mini" | "phone" | "small" | "hero";
  detailed?: boolean;
  progress?: number;
}) {
  const dimensions = {
    mini: { width: 150, height: 198, padding: 12, art: 88, radius: 18 },
    phone: { width: 324, height: 392, padding: 18, art: 186, radius: 30 },
    small: { width: 300, height: 424, padding: 22, art: 182, radius: 30 },
    hero: { width: 520, height: 720, padding: 34, art: 344, radius: 42 },
  }[size];

  const isHero = size === "hero";

  return (
    <article
      style={{
        width: dimensions.width,
        height: dimensions.height,
        borderRadius: dimensions.radius,
        padding: dimensions.padding,
        position: "relative",
        overflow: "hidden",
        color: "#fff",
        background: cardGradient(song),
        border: "1px solid rgba(255,255,255,0.28)",
        boxShadow: `0 38px 130px ${song.palette[1]}44`,
        opacity: progress,
        transform: `translateY(${interpolate(progress, [0, 1], [56, 0])}px) scale(${interpolate(progress, [0, 1], [0.96, 1])})`,
      }}
    >
      <HoloLayer song={song} />
      <div style={{ position: "relative", zIndex: 2 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <strong style={{ fontSize: isHero ? 24 : size === "mini" ? 12 : 17 }}>SGNL</strong>
          <RarityBadge rarity={song.rarity} small={size === "mini"} />
        </div>
        <AlbumArt song={song} size={dimensions.art} />
        <strong style={{ display: "block", fontSize: isHero ? 46 : size === "mini" ? 15 : 28, lineHeight: 1, marginTop: isHero ? 32 : 18 }}>
          {song.title}
        </strong>
        <span style={{ display: "block", fontSize: isHero ? 25 : size === "mini" ? 11 : 17, color: "rgba(255,255,255,0.82)", marginTop: 8 }}>
          {song.artist}
        </span>
        {detailed && (
          <>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 22 }}>
              {song.genre.map((tag) => (
                <span key={tag} style={tagStyle}>
                  {tag}
                </span>
              ))}
            </div>
            <p style={{ margin: "20px 0 0", color: "rgba(255,255,255,0.82)", fontSize: 18, lineHeight: 1.3 }}>
              {song.prompt}
            </p>
          </>
        )}
      </div>
      <div style={cardFooter(isHero)}>
        <span>by {song.submitter}</span>
        <span>{isHero ? "#007 / 100" : "#07"}</span>
      </div>
    </article>
  );
}

function Pack({ x, y, open, small = false }: { x: number; y: number; open: number; small?: boolean }) {
  const width = small ? 292 : 430;
  const height = small ? 310 : 540;

  return (
    <div
      style={{
        position: small ? "relative" : "absolute",
        left: x,
        top: y,
        width,
        height,
        borderRadius: small ? 34 : 48,
        padding: small ? 26 : 44,
        background: "linear-gradient(145deg, #ff2d55 0%, #8a5cff 48%, #00c7be 100%)",
        color: "#fff",
        overflow: "hidden",
        boxShadow: "0 46px 145px rgba(122,92,255,0.34)",
        transform: `scale(${interpolate(open, [0, 1], [1, 1.08])}) rotate(${interpolate(open, [0, 1], [0, -2])}deg)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: -28,
          right: -28,
          top: interpolate(open, [0, 1], [0, -170]),
          height: small ? 84 : 136,
          background: "rgba(255,255,255,0.32)",
          transform: `rotate(${interpolate(open, [0, 1], [0, -9])}deg)`,
          borderBottom: "1px solid rgba(255,255,255,0.36)",
        }}
      />
      <Disc3 size={small ? 64 : 104} style={{ position: "absolute", right: small ? 22 : 38, bottom: small ? 24 : 42, opacity: 0.7 }} />
      <div style={{ position: "relative", zIndex: 2 }}>
        <strong style={{ fontSize: small ? 23 : 34 }}>SGNL Vol. 24</strong>
        <h3 style={{ margin: small ? "68px 0 0" : "120px 0 0", fontSize: small ? 42 : 70, lineHeight: 0.88, letterSpacing: 0 }}>
          Velvet Collective
        </h3>
        <p style={{ fontSize: small ? 17 : 24, fontWeight: 800, marginTop: small ? 30 : 58 }}>
          6 songs · 6 cards · Friday drop
        </p>
      </div>
    </div>
  );
}

function RarityBadge({ rarity, small = false }: { rarity: Rarity; small?: boolean }) {
  const colors: Record<Rarity, string> = {
    Standard: "#e8e9f0",
    Rare: "#64d2ff",
    "Ultra Rare": "#ffcc70",
  };

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: small ? 4 : 7,
        minHeight: small ? 22 : 34,
        borderRadius: 999,
        padding: small ? "0 8px" : "0 13px",
        background: `${colors[rarity]}22`,
        color: colors[rarity],
        border: `1px solid ${colors[rarity]}88`,
        fontSize: small ? 8 : 13,
        fontWeight: 900,
        whiteSpace: "nowrap",
      }}
    >
      <Sparkles size={small ? 9 : 14} />
      {rarity}
    </span>
  );
}

function ActionButtons({
  x,
  y,
  progress,
  compact = false,
}: {
  x: number;
  y: number;
  progress: number;
  compact?: boolean;
}) {
  const items = [
    [Heart, "Like", "42"],
    [Share2, "Instagram", "Story"],
    [MessageCircle, "iMessage", "Group chat"],
    [Download, "Export", "Apple Music / Spotify"],
  ] as const;

  return (
    <div
      style={{
        position: compact ? "relative" : "absolute",
        left: x,
        top: y,
        display: "grid",
        gridTemplateColumns: compact ? "repeat(4, 1fr)" : "1fr",
        gap: compact ? 10 : 16,
        opacity: progress,
      }}
    >
      {items.map(([Icon, label, value], index) => (
        <div
          key={label}
          style={{
            width: compact ? 72 : 560,
            minHeight: compact ? 64 : 82,
            borderRadius: compact ? 22 : 26,
            padding: compact ? "10px 6px" : "0 24px",
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.16)",
            backdropFilter: "blur(18px)",
            display: "flex",
            flexDirection: compact ? "column" : "row",
            alignItems: "center",
            justifyContent: compact ? "center" : "flex-start",
            gap: compact ? 6 : 18,
            fontSize: compact ? 10 : 23,
            transform: `translateX(${interpolate(progress, [0, 1], [80 + index * 16, 0])}px)`,
          }}
        >
          <Icon size={compact ? 21 : 30} color={index === 0 ? "#ff4b72" : "#64d2ff"} fill={index === 0 ? "#ff4b72" : "none"} />
          <strong style={{ flex: compact ? "initial" : 1 }}>{label}</strong>
          {!compact && <span style={{ color: "#bfc3d4" }}>{value}</span>}
        </div>
      ))}
    </div>
  );
}

function BinderGrid({ x, y, progress }: { x: number; y: number; progress: number }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: progress }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: 800, marginBottom: 20 }}>
        <div>
          <strong style={{ display: "block", fontSize: 30 }}>Your Binder</strong>
          <span style={{ color: "#aeb3c2", fontSize: 20 }}>24 cards · 4 group packs</span>
        </div>
        <div style={segmentControl}>
          <span style={segmentActive}>Mine</span>
          <span>Archive</span>
        </div>
      </div>
      <div style={{ width: 810, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18 }}>
        {songs.concat(songs.slice(0, 2)).map((song, index) => (
          <div
            key={`${song.title}-${index}`}
            style={{
              transform: `translateY(${interpolate(progress, [0, 1], [50 + index * 7, 0])}px)`,
            }}
          >
            <SongCard song={song} size="mini" />
          </div>
        ))}
      </div>
    </div>
  );
}

function AlbumArt({ song, size }: { song: Song; size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: Math.max(14, size * 0.12),
        margin: size > 250 ? "42px auto 0" : "18px auto 0",
        background: albumGradient(song),
        position: "relative",
        overflow: "hidden",
        boxShadow: "inset 0 0 80px rgba(255,255,255,0.16), 0 18px 60px rgba(0,0,0,0.25)",
      }}
    >
      <div style={{ position: "absolute", inset: "18%", borderRadius: 999, border: `${Math.max(2, size * 0.025)}px solid rgba(255,255,255,0.52)` }} />
      <Music2 size={Math.round(size * 0.3)} color="rgba(255,255,255,0.9)" style={{ position: "absolute", left: "35%", top: "35%" }} />
      <div style={{ position: "absolute", left: -20, right: -20, bottom: "18%", height: "14%", background: "rgba(255,255,255,0.18)", transform: "rotate(-12deg)" }} />
    </div>
  );
}

function DetailPanel({ song, progress }: { song: Song; progress: number }) {
  return (
    <div
      style={{
        position: "absolute",
        left: 1030,
        top: 540,
        width: 610,
        borderRadius: 32,
        padding: 28,
        background: "rgba(255,255,255,0.1)",
        border: "1px solid rgba(255,255,255,0.16)",
        backdropFilter: "blur(20px)",
        opacity: progress,
        transform: `translateY(${interpolate(progress, [0, 1], [46, 0])}px)`,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 20 }}>
        <div>
          <div style={{ color: "#aeb3c2", fontSize: 18 }}>Album</div>
          <strong style={{ fontSize: 26 }}>{song.album}</strong>
        </div>
        <RarityBadge rarity={song.rarity} />
      </div>
      <AudioPreview song={song} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 22 }}>
        <Metric label="Rarity signal" value={song.reason} />
        <Metric label="Discovery stat" value={song.stats} />
      </div>
    </div>
  );
}

function AudioPreview({ song }: { song: Song }) {
  const frame = useCurrentFrame();

  return (
    <div style={{ marginTop: 24, height: 76, borderRadius: 24, background: "rgba(0,0,0,0.22)", display: "flex", alignItems: "center", gap: 18, padding: "0 20px" }}>
      <div style={{ width: 42, height: 42, borderRadius: 999, background: "#fff", color: "#11131a", display: "grid", placeItems: "center" }}>
        <Play size={20} fill="currentColor" />
      </div>
      <div style={{ flex: 1, display: "flex", alignItems: "end", gap: 5, height: 34 }}>
        {Array.from({ length: 34 }).map((_, index) => {
          const pulse = interpolate(Math.sin(frame / 6 + index * 0.6), [-1, 1], [0.25, 1]);
          return (
            <span
              key={index}
              style={{
                width: 6,
                height: 8 + pulse * (20 + (index % 5) * 3),
                borderRadius: 99,
                background: index < 18 ? song.palette[0] : "rgba(255,255,255,0.24)",
              }}
            />
          );
        })}
      </div>
      <span style={{ color: "#bfc3d4", fontWeight: 800 }}>0:23</span>
    </div>
  );
}

function RarityRow({
  rarity,
  description,
  stat,
  progress,
}: {
  rarity: Rarity;
  description: string;
  stat: string;
  progress: number;
}) {
  return (
    <div
      style={{
        height: 134,
        marginBottom: 20,
        padding: "0 26px",
        borderRadius: 32,
        background: "rgba(255,255,255,0.09)",
        border: "1px solid rgba(255,255,255,0.14)",
        backdropFilter: "blur(18px)",
        display: "flex",
        alignItems: "center",
        gap: 24,
        opacity: progress,
        transform: `translateX(${interpolate(progress, [0, 1], [90, 0])}px)`,
      }}
    >
      <RarityBadge rarity={rarity} />
      <div style={{ flex: 1 }}>
        <strong style={{ display: "block", fontSize: 26 }}>{description}</strong>
        <span style={{ color: "#aeb3c2", fontSize: 20 }}>{stat}</span>
      </div>
      <BarChart3 size={36} color="#64d2ff" />
    </div>
  );
}

function BattleCard({ song, side, delay }: { song: Song; side: "left" | "right"; delay: number }) {
  const frame = useCurrentFrame();
  const progress = ease(frame, delay, 58);
  const left = side === "left";

  return (
    <div
      style={{
        position: "absolute",
        left: left ? 0 : 478,
        top: left ? 94 : 36,
        opacity: progress,
        transform: `translateX(${interpolate(progress, [0, 1], [left ? -140 : 140, 0])}px) rotate(${left ? -7 : 8}deg)`,
      }}
    >
      <SongCard song={song} size="small" />
      <div style={{ ...battlePrompt, background: left ? "rgba(100,210,255,0.18)" : "rgba(255,75,114,0.18)" }}>
        {left ? <Trophy size={25} /> : <Flame size={25} />}
        {left ? "Road trip anthem" : "Friday night opener"}
      </div>
    </div>
  );
}

function Leaderboard({ progress }: { progress: number }) {
  return (
    <div
      style={{
        position: "absolute",
        left: 208,
        bottom: 4,
        width: 412,
        borderRadius: 28,
        padding: 22,
        background: "rgba(255,255,255,0.11)",
        border: "1px solid rgba(255,255,255,0.15)",
        backdropFilter: "blur(18px)",
        opacity: progress,
        transform: `translateY(${interpolate(progress, [0, 1], [50, 0])}px)`,
      }}
    >
      <strong style={{ display: "block", fontSize: 24, marginBottom: 16 }}>Weekly ranking</strong>
      {["Taylor +18", "You +15", "Riley +12"].map((row, index) => (
        <div key={row} style={{ display: "flex", alignItems: "center", gap: 12, height: 38, fontSize: 20 }}>
          <BadgeCheck size={22} color={index === 0 ? "#ffcc70" : "#64d2ff"} />
          <span>{row}</span>
        </div>
      ))}
    </div>
  );
}

function MemberStrip({ progress }: { progress: number }) {
  return (
    <div style={{ position: "absolute", left: 150, top: 704, display: "flex", gap: 16, opacity: progress }}>
      {members.map((member, index) => (
        <div
          key={member}
          style={{
            width: 88,
            height: 88,
            borderRadius: 28,
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.16)",
            display: "grid",
            placeItems: "center",
            fontWeight: 900,
            fontSize: 27,
            transform: `translateY(${interpolate(progress, [0, 1], [24 + index * 7, 0])}px)`,
          }}
        >
          {member[0]}
        </div>
      ))}
    </div>
  );
}

function FloatingSong({ song, x, y, rotate, delay }: { song: Song; x: number; y: number; rotate: number; delay: number }) {
  const frame = useCurrentFrame();
  const progress = ease(frame, delay, 46);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity: progress * 0.95,
        transform: `translateY(${interpolate(progress, [0, 1], [80, 0])}px) rotate(${rotate}deg)`,
      }}
    >
      <SongCard song={song} size="small" />
    </div>
  );
}

function SceneCopy({
  kicker,
  title,
  body,
  align = "left",
}: {
  kicker: string;
  title: string;
  body: string;
  align?: "left" | "right";
}) {
  const frame = useCurrentFrame();
  const progress = ease(frame, 0, 58);

  return (
    <div
      style={{
        ...copyBlock,
        left: align === "right" ? 1010 : 130,
        top: 152,
        width: align === "right" ? 680 : 720,
        opacity: progress,
        transform: `translateY(${interpolate(progress, [0, 1], [38, 0])}px)`,
      }}
    >
      <div style={kickerStyle}>{kicker}</div>
      <h2 style={headline}>{title}</h2>
      <p style={bodyCopy}>{body}</p>
    </div>
  );
}

function Callout({ x, y, delay, icon, children }: { x: number; y: number; delay: number; icon: ReactNode; children: ReactNode }) {
  const frame = useCurrentFrame();
  const progress = ease(frame, delay, 42);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        minWidth: 454,
        height: 78,
        borderRadius: 26,
        padding: "0 24px",
        background: "rgba(255,255,255,0.94)",
        color: "#11131a",
        display: "flex",
        alignItems: "center",
        gap: 16,
        fontSize: 23,
        fontWeight: 860,
        opacity: progress,
        transform: `translateY(${interpolate(progress, [0, 1], [30, 0])}px) scale(${interpolate(progress, [0, 1], [0.96, 1])})`,
        boxShadow: "0 26px 90px rgba(0,0,0,0.28)",
      }}
    >
      {icon}
      {children}
    </div>
  );
}

function ExportPill({ delay }: { delay: number }) {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [delay, delay + 26], [0, 1], {
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 1064,
        top: 768,
        height: 78,
        borderRadius: 999,
        padding: "0 30px",
        background: "#f8f7fb",
        color: "#101116",
        display: "flex",
        alignItems: "center",
        gap: 16,
        fontSize: 24,
        fontWeight: 900,
        opacity: progress,
        transform: `scale(${interpolate(progress, [0, 1], [0.75, 1])})`,
        boxShadow: "0 24px 80px rgba(255,255,255,0.2)",
      }}
    >
      <Download size={28} />
      Pack exported as playlist
    </div>
  );
}

function StatsDock({ progress }: { progress: number }) {
  return (
    <div
      style={{
        position: "absolute",
        left: 150,
        top: 666,
        display: "flex",
        gap: 18,
        opacity: progress,
        transform: `translateY(${interpolate(progress, [0, 1], [36, 0])}px)`,
      }}
    >
      <StatCard icon={<Archive size={30} />} label="Archive" value="18 Friday packs" />
      <StatCard icon={<Users size={30} />} label="Group" value="6 collectors" />
      <StatCard icon={<Sparkles size={30} />} label="Badges" value="4 unlocked" />
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div style={{ width: 190, height: 132, borderRadius: 28, padding: 20, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)" }}>
      <div style={{ color: "#64d2ff" }}>{icon}</div>
      <strong style={{ display: "block", fontSize: 23, marginTop: 16 }}>{label}</strong>
      <span style={{ color: "#aeb3c2", fontSize: 16 }}>{value}</span>
    </div>
  );
}

function MemberLine({ name, index, ready }: { name: string; index: number; ready: boolean }) {
  return (
    <div style={{ height: 44, display: "flex", alignItems: "center", gap: 12 }}>
      <span style={{ width: 34, height: 34, borderRadius: 12, background: avatarColors[index], display: "grid", placeItems: "center", color: "#08090d", fontWeight: 900 }}>
        {name[0]}
      </span>
      <strong style={{ flex: 1, fontSize: 15 }}>{name}</strong>
      <span style={{ color: ready ? "#7ef1bd" : "#ffcc70", fontSize: 13, fontWeight: 800 }}>{ready ? "Submitted" : "Pending"}</span>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ borderRadius: 22, padding: 18, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)" }}>
      <div style={{ color: "#aeb3c2", fontSize: 15 }}>{label}</div>
      <strong style={{ display: "block", fontSize: 18, marginTop: 7 }}>{value}</strong>
    </div>
  );
}

function SgnlLogo({ scale, centered = false }: { scale: number; centered?: boolean }) {
  return (
    <div style={{ display: "flex", justifyContent: centered ? "center" : "flex-start", alignItems: "center", gap: 18, transform: `scale(${interpolate(scale, [0, 1], [0.9, 1])})`, transformOrigin: centered ? "center" : "left center" }}>
      <div style={{ width: 84, height: 84, borderRadius: 24, background: "linear-gradient(135deg, #ff2d55, #7c5cff 52%, #00c7be)", display: "grid", placeItems: "center", boxShadow: "0 24px 90px rgba(255,45,85,0.35)" }}>
        <Disc3 size={48} color="#fff" />
      </div>
      <div style={{ fontSize: 66, fontWeight: 950, letterSpacing: 0 }}>SGNL</div>
    </div>
  );
}

function Scene({ children, camera = 1 }: { children: ReactNode; camera?: number }) {
  const frame = useCurrentFrame();
  const fadeIn = ease(frame, 0, 22);
  const fadeOut = interpolate(frame, [SCENE - 28, SCENE], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        opacity: Math.min(fadeIn, fadeOut),
        transform: `scale(${camera})`,
        transformOrigin: "center",
      }}
    >
      {children}
    </AbsoluteFill>
  );
}

function AmbientBackground() {
  const frame = useCurrentFrame();
  const drift = interpolate(Math.sin(frame / 88), [-1, 1], [-22, 22]);

  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 62, borderRadius: 50, border: "1px solid rgba(255,255,255,0.06)", boxShadow: "inset 0 0 160px rgba(255,255,255,0.05)" }} />
      <div style={{ position: "absolute", left: 126 + drift, top: 72, width: 620, height: 620, borderRadius: 999, background: "radial-gradient(circle, rgba(255,45,85,0.18), transparent 64%)", filter: "blur(10px)" }} />
      <div style={{ position: "absolute", right: 40 - drift, bottom: 20, width: 780, height: 780, borderRadius: 999, background: "radial-gradient(circle, rgba(0,199,190,0.13), transparent 62%)", filter: "blur(14px)" }} />
    </AbsoluteFill>
  );
}

function HoloLayer({ song }: { song: Song }) {
  const frame = useCurrentFrame();
  const shift = interpolate(Math.sin(frame / 32), [-1, 1], [-80, 80]);

  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(115deg, transparent 20%, ${song.palette[0]}22 44%, rgba(255,255,255,0.38) 49%, ${song.palette[2]}20 56%, transparent 76%)`, transform: `translateX(${shift}px)`, mixBlendMode: "screen" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.26), transparent 28%)" }} />
    </>
  );
}

function cardGradient(song: Song) {
  return `linear-gradient(145deg, ${song.palette[2]} 0%, ${song.palette[1]} 50%, ${song.palette[0]} 120%)`;
}

function albumGradient(song: Song) {
  return `radial-gradient(circle at 28% 24%, rgba(255,255,255,0.56), transparent 18%), linear-gradient(135deg, ${song.palette[0]}, ${song.palette[1]} 48%, ${song.palette[2]})`;
}

function ease(frame: number, start: number, duration: number, output: [number, number] = [0, 1]) {
  return interpolate(frame, [start, start + duration], output, {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

function clamp(value: number) {
  return Math.max(0, Math.min(1, value));
}

const copyBlock: CSSProperties = {
  position: "absolute",
  zIndex: 8,
};

const kickerStyle: CSSProperties = {
  color: "#64d2ff",
  fontSize: 24,
  fontWeight: 900,
  marginBottom: 18,
};

const headline: CSSProperties = {
  margin: 0,
  fontSize: 68,
  lineHeight: 0.98,
  letterSpacing: 0,
  fontWeight: 950,
};

const bodyCopy: CSSProperties = {
  margin: "26px 0 0",
  color: "#c8ccda",
  fontSize: 28,
  lineHeight: 1.32,
};

const phoneGlass: CSSProperties = {
  marginTop: 22,
  borderRadius: 26,
  padding: 20,
  background: "rgba(255,255,255,0.1)",
  border: "1px solid rgba(255,255,255,0.12)",
};

const searchBox: CSSProperties = {
  marginTop: 24,
  height: 52,
  borderRadius: 18,
  background: "rgba(255,255,255,0.1)",
  border: "1px solid rgba(255,255,255,0.12)",
  display: "flex",
  alignItems: "center",
  gap: 12,
  padding: "0 16px",
  color: "#dfe2ea",
};

const submitButton: CSSProperties = {
  marginTop: 24,
  width: "100%",
  height: 60,
  border: 0,
  borderRadius: 21,
  background: "linear-gradient(135deg, #ff2d55, #8a5cff)",
  color: "#fff",
  fontSize: 18,
  fontWeight: 900,
};

const tagStyle: CSSProperties = {
  padding: "8px 12px",
  borderRadius: 999,
  background: "rgba(255,255,255,0.16)",
  border: "1px solid rgba(255,255,255,0.18)",
  fontSize: 15,
  fontWeight: 800,
};

const battlePrompt: CSSProperties = {
  marginTop: 20,
  borderRadius: 22,
  padding: "16px 20px",
  border: "1px solid rgba(255,255,255,0.16)",
  fontSize: 22,
  fontWeight: 850,
  display: "flex",
  gap: 12,
  alignItems: "center",
};

const segmentControl: CSSProperties = {
  height: 46,
  borderRadius: 999,
  padding: 5,
  background: "rgba(255,255,255,0.1)",
  display: "flex",
  alignItems: "center",
  gap: 6,
  color: "#aeb3c2",
  fontSize: 16,
  fontWeight: 850,
};

const segmentActive: CSSProperties = {
  height: 36,
  borderRadius: 999,
  padding: "0 16px",
  background: "#f8f7fb",
  color: "#101116",
  display: "grid",
  placeItems: "center",
};

const avatarColors = ["#ff7a95", "#64d2ff", "#ffcc70", "#7ef1bd", "#c084fc", "#f8f7fb"];

function resultRow(selected: boolean): CSSProperties {
  return {
    minHeight: 76,
    borderRadius: 22,
    padding: "10px 12px",
    display: "flex",
    alignItems: "center",
    gap: 14,
    background: selected ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.06)",
    border: `1px solid ${selected ? "rgba(126,241,189,0.45)" : "rgba(255,255,255,0.08)"}`,
  };
}

function cardFooter(hero: boolean): CSSProperties {
  return {
    position: "absolute",
    left: hero ? 34 : 18,
    right: hero ? 34 : 18,
    bottom: hero ? 30 : 18,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: hero ? 20 : 13,
    fontWeight: 900,
    color: "rgba(255,255,255,0.86)",
    zIndex: 2,
  };
}
