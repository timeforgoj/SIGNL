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
  Check,
  Download,
  Flame,
  Heart,
  Music,
  Play,
  Search,
  Send,
  Share2,
  Shield,
  Sparkles,
  Swords,
  Trophy,
  Users,
} from "lucide-react";

const songs = [
  ["Sweet Disposition", "The Temper Trap", "Rare", "You", "#58c9ff", "linear-gradient(145deg, #10162f, #1e6d93 54%, #d8eef5)"],
  ["Space Song", "Beach House", "Holographic", "Avery", "#d7a5ff", "linear-gradient(145deg, #211236, #9f5be7 48%, #f6d4ff)"],
  ["Get Lucky", "Daft Punk", "Epic", "Riley", "#ffd15b", "linear-gradient(145deg, #2c2015, #d6952f 50%, #fff0b1)"],
  ["Intro", "The xx", "Uncommon", "Jordan", "#8be38b", "linear-gradient(145deg, #0f2219, #419563 55%, #d9ffd7)"],
  ["Holocene", "Bon Iver", "Common", "Sam", "#d9dddf", "linear-gradient(145deg, #30383d, #829096 54%, #eef1ef)"],
  ["The Less I Know", "Tame Impala", "Rare", "Taylor", "#ff798f", "linear-gradient(145deg, #2d1220, #d85875 50%, #ffd6dd)"],
].map(([title, artist, rarity, submitter, color, gradient]) => ({
  title,
  artist,
  rarity,
  submitter,
  color,
  gradient,
}));

const rarities = [
  ["Common", "900 prints", "#d9dddf"],
  ["Uncommon", "500 prints", "#8be38b"],
  ["Rare", "250 prints", "#58c9ff"],
  ["Epic", "100 prints", "#ffd15b"],
  ["Holographic", "25 prints", "#d7a5ff"],
];

const stage = {
  background:
    "radial-gradient(circle at 18% 18%, rgba(88, 201, 255, 0.28), transparent 26%), radial-gradient(circle at 78% 20%, rgba(255, 209, 91, 0.18), transparent 26%), linear-gradient(135deg, #081014 0%, #10151a 46%, #151019 100%)",
  color: "#f6f3ea",
  fontFamily:
    'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  overflow: "hidden",
};

export const SGNLLaunchVideo = () => (
  <AbsoluteFill style={stage}>
    <Background />
    <Sequence from={0} durationInFrames={150} premountFor={30}>
      <HeroScene />
    </Sequence>
    <Sequence from={120} durationInFrames={210} premountFor={30}>
      <SubmitScene />
    </Sequence>
    <Sequence from={300} durationInFrames={210} premountFor={30}>
      <FridayPackScene />
    </Sequence>
    <Sequence from={480} durationInFrames={210} premountFor={30}>
      <SubmissionsScene />
    </Sequence>
    <Sequence from={660} durationInFrames={210} premountFor={30}>
      <SocialToolsScene />
    </Sequence>
    <Sequence from={840} durationInFrames={180} premountFor={30}>
      <RarityScene />
    </Sequence>
    <Sequence from={990} durationInFrames={180} premountFor={30}>
      <BattleScene />
    </Sequence>
    <Sequence from={1140} durationInFrames={120} premountFor={30}>
      <FinalScene />
    </Sequence>
  </AbsoluteFill>
);

function HeroScene() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const phone = spring({ frame: frame - 10, fps, config: { damping: 18, stiffness: 90 } });

  return (
    <Scene>
      <Copy
        kicker="SGNL"
        title="Turn every Friday into a music card drop."
        body="Submit one song. Open the group pack. Collect the week your friends were actually listening to."
        progress={ease(frame, 0, 1.1 * fps)}
      />
      <div
        style={{
          opacity: ease(frame, 0.35 * fps, 1.2 * fps),
          transform: `translateX(${interpolate(phone, [0, 1], [160, 0])}px) rotate(${interpolate(phone, [0, 1], [5, -2])}deg)`,
        }}
      >
        <Phone mode="drop" />
      </div>
      <FloatingCard song={songs[1]} x={1160} y={94} rotate={10} delay={20} />
      <FloatingCard song={songs[2]} x={1320} y={650} rotate={-8} delay={34} />
    </Scene>
  );
}

function SubmitScene() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Scene>
      <Phone mode="submit" />
      <Copy
        kicker="Submit"
        title="Pick the one track that owned your week."
        body="A single locked submission keeps the drop focused, social, and impossible to overthink."
        progress={ease(frame, 0, fps)}
        align="right"
      />
      <Callout x={1040} y={218} progress={ease(frame, 0.4 * fps, 0.8 * fps)} icon={<Search size={28} />}>
        Search Apple Music or Spotify
      </Callout>
      <Callout x={1100} y={462} progress={pop(frame, 2.1 * fps, fps)} icon={<Send size={28} />}>
        Confirm your weekly repeat
      </Callout>
      <Pill x={1200} y={618} scale={pop(frame, 3.5 * fps, fps)} icon={<Check size={24} />}>
        Submission locked
      </Pill>
    </Scene>
  );
}

function FridayPackScene() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const open = ease(frame, 2.2 * fps, 1.1 * fps);
  const flash = interpolate(frame, [2.8 * fps, 3.1 * fps, 3.6 * fps], [0, 0.7, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <Scene>
      <Copy
        kicker="Friday"
        title="The pack opens when the group is ready."
        body="Everyone's card lands in one shared reveal, built for the weekly group ritual."
        progress={ease(frame, 0, fps)}
      />
      <Pack open={open} />
      <MemberRail progress={ease(frame, fps, fps)} />
      <div style={{ position: "absolute", inset: 0, background: "#f8f0c7", opacity: flash, mixBlendMode: "screen" }} />
    </Scene>
  );
}

function SubmissionsScene() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Scene>
      <Copy
        kicker="Reveal"
        title="See everyone's submissions as collectible cards."
        body="Every song keeps its submitter, rarity class, edition number, and the group context that made it matter."
        progress={ease(frame, 0, fps)}
        narrow
      />
      <div style={{ position: "absolute", left: 740, top: 120, width: 980, height: 780 }}>
        {songs.map((song, index) => {
          const p = ease(frame, (0.4 + index * 0.12) * fps, 0.7 * fps);
          return (
            <div
              key={song.title}
              style={{
                position: "absolute",
                left: (index % 3) * 285,
                top: Math.floor(index / 3) * 340,
                opacity: p,
                transform: `translateY(${interpolate(p, [0, 1], [70, 0])}px)`,
              }}
            >
              <SongCard song={song} small />
            </div>
          );
        })}
      </div>
    </Scene>
  );
}

function SocialToolsScene() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Scene>
      <SongCard song={songs[1]} large />
      <Copy
        kicker="After the reveal"
        title="Like it, share it, export the playlist."
        body="The pack becomes a playable artifact for the group chat, your binder, and your streaming library."
        progress={ease(frame, 0, fps)}
        align="right"
      />
      <ToolRow x={1080} y={430} progress={ease(frame, fps, fps)} />
      <ReactionBurst x={1148} y={468} scale={pop(frame, 2.1 * fps, fps)} />
      <Pill x={1170} y={610} scale={pop(frame, 3.3 * fps, fps)} icon={<Download size={26} />}>
        Friday pack exported
      </Pill>
    </Scene>
  );
}

function RarityScene() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Scene>
      <Copy
        kicker="Rarity"
        title="Every song gets a collectible class."
        body="Rarity turns taste into a game layer: common finds, rare gems, epics, and holographic moments."
        progress={ease(frame, 0, fps)}
      />
      <div style={{ position: "absolute", left: 820, top: 162, width: 760 }}>
        {rarities.map(([label, prints, color], index) => {
          const p = ease(frame, (0.4 + index * 0.18) * fps, 0.7 * fps);
          return (
            <div
              key={label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 22,
                height: 112,
                marginBottom: 18,
                padding: "0 28px",
                borderRadius: 26,
                color: "#fff",
                border: `1px solid ${color}55`,
                background: `linear-gradient(90deg, ${color}25, rgba(255,255,255,0.07))`,
                boxShadow: `0 22px 70px ${color}18`,
                opacity: p,
                transform: `translateX(${interpolate(p, [0, 1], [110, 0])}px)`,
              }}
            >
              <Sparkles size={34} color={color} />
              <strong style={{ fontSize: 35, flex: 1 }}>{label}</strong>
              <span style={{ fontSize: 25, color: "#d9d1c7" }}>{prints}</span>
            </div>
          );
        })}
      </div>
    </Scene>
  );
}

function BattleScene() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clash = pop(frame, 2.25 * fps, fps);

  return (
    <Scene>
      <Copy
        kicker="Challenges"
        title="Card battles turn the drop into a weekly prompt."
        body="Face off on prompts like Road Trip Anthem, Bedroom Pop Sleeper, or Best Friday Night opener."
        progress={ease(frame, 0, fps)}
        narrow
      />
      <div style={{ position: "absolute", left: 780, top: 150, width: 840, height: 620 }}>
        <BattleCard song={songs[0]} side="left" progress={ease(frame, 0.8 * fps, fps)} />
        <BattleCard song={songs[2]} side="right" progress={ease(frame, 1.1 * fps, fps)} />
        <div
          style={{
            position: "absolute",
            left: 360,
            top: 206,
            width: 128,
            height: 128,
            borderRadius: 999,
            background: "linear-gradient(135deg, #f9e7a3, #ff6f70)",
            display: "grid",
            placeItems: "center",
            color: "#17100e",
            boxShadow: "0 22px 80px rgba(255, 130, 92, 0.45)",
            opacity: clash,
            transform: `scale(${interpolate(clash, [0, 1], [0.4, 1])}) rotate(${interpolate(clash, [0, 1], [-30, 0])}deg)`,
          }}
        >
          <Swords size={58} />
        </div>
        <Pill x={260} y={556} scale={pop(frame, 3.3 * fps, fps)} icon={<Trophy size={26} />}>
          Sweet Disposition wins: 64%
        </Pill>
      </div>
    </Scene>
  );
}

function FinalScene() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logo = spring({ frame, fps, config: { damping: 16, stiffness: 80 } });

  return (
    <AbsoluteFill style={{ display: "grid", placeItems: "center", textAlign: "center" }}>
      <div style={{ opacity: ease(frame, 0, fps), transform: `scale(${interpolate(logo, [0, 1], [0.9, 1])})` }}>
        <div style={{ fontSize: 112, fontWeight: 950, letterSpacing: 0 }}>SGNL</div>
        <div style={{ fontSize: 44, color: "#d8d2c6", marginTop: 18 }}>Submit. Open. Collect. Challenge.</div>
        <div
          style={{
            margin: "54px auto 0",
            width: 420,
            height: 72,
            borderRadius: 999,
            display: "grid",
            placeItems: "center",
            background: "#f6f3ea",
            color: "#101316",
            fontSize: 28,
            fontWeight: 850,
          }}
        >
          Fridays sound better together.
        </div>
      </div>
    </AbsoluteFill>
  );
}

function Scene({ children }) {
  return <AbsoluteFill style={{ padding: "88px 116px" }}>{children}</AbsoluteFill>;
}

function Copy({ kicker, title, body, progress, align = "left", narrow = false }) {
  return (
    <div
      style={{
        position: "absolute",
        top: 160,
        left: align === "right" ? 1040 : 116,
        width: narrow ? 570 : 680,
        opacity: progress,
        transform: `translateY(${interpolate(progress, [0, 1], [38, 0])}px)`,
        zIndex: 5,
      }}
    >
      <div style={{ color: "#9fe3ff", fontSize: 26, fontWeight: 800, letterSpacing: 0, marginBottom: 20 }}>{kicker}</div>
      <h1 style={{ fontSize: 74, lineHeight: 0.95, margin: 0, letterSpacing: 0, fontWeight: 950 }}>{title}</h1>
      <p style={{ fontSize: 30, lineHeight: 1.28, color: "#d8d2c6", marginTop: 28 }}>{body}</p>
    </div>
  );
}

function Phone({ mode }) {
  return (
    <div
      style={{
        position: "absolute",
        left: 1050,
        top: 92,
        width: 420,
        height: 840,
        borderRadius: 56,
        padding: 16,
        background: "linear-gradient(145deg, #2d3035, #090b0d)",
        boxShadow: "0 44px 130px rgba(0,0,0,0.5)",
      }}
    >
      <div style={{ height: "100%", borderRadius: 42, overflow: "hidden", background: "#f4eee4", color: "#15171a", padding: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 850, fontSize: 18 }}>
          <span>9:41</span>
          <span>SGNL</span>
        </div>
        {mode === "submit" ? <PhoneSubmit /> : <PhoneDrop />}
      </div>
    </div>
  );
}

function PhoneDrop() {
  return (
    <>
      <div style={{ marginTop: 42 }}>
        <h2 style={{ margin: 0, fontSize: 32 }}>Velvet Collective</h2>
        <p style={{ margin: "8px 0 0", color: "#6c6258", fontSize: 17 }}>6 members · weekly drop</p>
      </div>
      <div style={{ marginTop: 28, height: 112, borderRadius: 24, background: "#171b1e", color: "#f6f3ea", padding: 22 }}>
        <span style={{ color: "#a8abb0", fontSize: 16 }}>Pack opens in</span>
        <strong style={{ display: "block", fontSize: 34, marginTop: 10 }}>00 : 04 : 12</strong>
      </div>
      <PackMini />
      <div style={{ marginTop: 24 }}>
        {["Avery", "Jordan", "Riley", "Sam", "Taylor", "You"].map((name, index) => (
          <div key={name} style={{ height: 48, display: "flex", alignItems: "center", gap: 12, fontSize: 16 }}>
            <Avatar index={index} />
            <strong style={{ flex: 1 }}>{name}</strong>
            <span style={{ color: index === 5 ? "#a57238" : "#437a43" }}>{index === 5 ? "Ready" : "Submitted"}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function PhoneSubmit() {
  return (
    <>
      <h2 style={{ margin: "42px 0 8px", fontSize: 31 }}>Submit your repeat</h2>
      <p style={{ color: "#756b61", margin: 0, fontSize: 17 }}>Week of May 16 - May 23</p>
      <div style={{ height: 52, borderRadius: 18, background: "#fff", display: "flex", alignItems: "center", gap: 12, padding: "0 16px", marginTop: 28, color: "#746c64" }}>
        <Search size={21} />
        <span>Sweet Disposition</span>
      </div>
      <div style={{ marginTop: 24 }}>
        {songs.slice(0, 4).map((song, index) => (
          <div key={song.title} style={{ display: "flex", alignItems: "center", gap: 14, height: 72 }}>
            <AlbumArt song={song} size={50} />
            <span style={{ flex: 1 }}>
              <strong style={{ display: "block", fontSize: 16 }}>{song.title}</strong>
              <small style={{ color: "#756b61" }}>{song.artist}</small>
            </span>
            {index === 0 ? <Check size={24} color="#2a874e" /> : <Play size={20} />}
          </div>
        ))}
      </div>
      <div style={{ marginTop: 26, height: 62, borderRadius: 22, background: "#171b1e", color: "#fff", display: "grid", placeItems: "center", fontWeight: 850, fontSize: 19 }}>
        Confirm Submission
      </div>
    </>
  );
}

function PackMini() {
  return (
    <div style={{ margin: "28px auto 0", width: 252, height: 254, borderRadius: 28, background: "linear-gradient(145deg, #64cff7, #c2f08d 46%, #f4cc55)", color: "#111316", padding: 24, boxShadow: "0 24px 58px rgba(75,85,70,0.25)" }}>
      <span style={{ fontWeight: 900 }}>SGNL Vol. 07</span>
      <strong style={{ display: "block", fontSize: 38, lineHeight: 0.95, marginTop: 40 }}>Velvet Collective</strong>
      <small style={{ display: "block", marginTop: 38, fontWeight: 800 }}>6 songs · 6 cards</small>
    </div>
  );
}

function Pack({ open }) {
  return (
    <div style={{ position: "absolute", left: 960, top: 210, width: 420, height: 520, borderRadius: 42, background: "linear-gradient(145deg, #5ccdf5, #bdf08d 46%, #ffd15b)", color: "#101316", padding: 42, boxShadow: "0 48px 130px rgba(66, 210, 200, 0.24)", overflow: "hidden", transform: `scale(${interpolate(open, [0, 1], [1, 1.08])})` }}>
      <div style={{ position: "absolute", left: -20, right: -20, top: interpolate(open, [0, 1], [0, -160]), height: 112, background: "rgba(255,255,255,0.35)", transform: `rotate(${interpolate(open, [0, 1], [0, -7])}deg)` }} />
      <span style={{ fontSize: 28, fontWeight: 900 }}>SGNL Vol. 07</span>
      <strong style={{ display: "block", fontSize: 70, lineHeight: 0.9, marginTop: 110 }}>Velvet Collective</strong>
      <Sparkles size={96} style={{ position: "absolute", right: 46, bottom: 52 }} />
    </div>
  );
}

function MemberRail({ progress }) {
  return (
    <div style={{ position: "absolute", left: 135, top: 642, display: "flex", gap: 18, opacity: progress }}>
      {["A", "J", "R", "S", "T", "Y"].map((letter, index) => (
        <div key={letter} style={{ width: 76, height: 76, borderRadius: 999, background: ["#ff8ea1", "#d7d9df", "#ffd15b", "#58c9ff", "#8be38b", "#f6f3ea"][index], color: "#101316", display: "grid", placeItems: "center", fontSize: 28, fontWeight: 900, transform: `translateY(${interpolate(progress, [0, 1], [26 + index * 5, 0])}px)` }}>
          {letter}
        </div>
      ))}
    </div>
  );
}

function SongCard({ song, small = false, large = false }) {
  const width = large ? 500 : small ? 240 : 320;
  const height = large ? 690 : small ? 310 : 430;

  return (
    <article style={{ width, height, borderRadius: large ? 38 : 28, padding: large ? 34 : 22, background: song.gradient, color: "#fff", boxShadow: `0 36px 110px ${song.color}26`, border: "1px solid rgba(255,255,255,0.24)", position: "relative", overflow: "hidden" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 900, fontSize: large ? 24 : 16 }}>
        <span>SGNL</span>
        <span>{song.rarity}</span>
      </div>
      <AlbumArt song={song} size={large ? 300 : small ? 136 : 190} />
      <strong style={{ display: "block", fontSize: large ? 46 : small ? 21 : 31, lineHeight: 1, marginTop: large ? 34 : 20 }}>{song.title}</strong>
      <span style={{ display: "block", fontSize: large ? 27 : small ? 15 : 20, marginTop: 10, opacity: 0.86 }}>{song.artist}</span>
      <div style={{ position: "absolute", left: large ? 34 : 22, right: large ? 34 : 22, bottom: large ? 34 : 22, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: large ? 22 : 14, fontWeight: 800 }}>
        <span>by {song.submitter}</span>
        <span>#12/250</span>
      </div>
    </article>
  );
}

function AlbumArt({ song, size }) {
  return (
    <div style={{ width: size, height: size, borderRadius: size > 120 ? 24 : 12, background: song.gradient, marginTop: size > 200 ? 54 : 18, display: "grid", placeItems: "center", border: "1px solid rgba(255,255,255,0.28)", boxShadow: "inset 0 0 80px rgba(255,255,255,0.16)" }}>
      <Music size={Math.round(size * 0.34)} color="rgba(255,255,255,0.86)" />
    </div>
  );
}

function ToolRow({ x, y, progress }) {
  const items = [
    [Heart, "Like", "18"],
    [Share2, "Share", "Group chat"],
    [Archive, "Save", "Binder"],
    [Download, "Export", "Playlist"],
  ];

  return (
    <div style={{ position: "absolute", left: x, top: y, display: "grid", gap: 18, opacity: progress }}>
      {items.map(([Icon, label, value], index) => (
        <div key={label} style={{ width: 520, height: 76, borderRadius: 24, padding: "0 24px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.18)", display: "flex", alignItems: "center", gap: 20, fontSize: 24, transform: `translateX(${interpolate(progress, [0, 1], [60 + index * 12, 0])}px)` }}>
          <Icon size={30} color="#9fe3ff" />
          <strong style={{ flex: 1 }}>{label}</strong>
          <span style={{ color: "#d8d2c6" }}>{value}</span>
        </div>
      ))}
    </div>
  );
}

function BattleCard({ song, side, progress }) {
  const isLeft = side === "left";
  return (
    <div style={{ position: "absolute", left: isLeft ? 0 : 476, top: isLeft ? 90 : 40, opacity: progress, transform: `translateX(${interpolate(progress, [0, 1], [isLeft ? -120 : 120, 0])}px) rotate(${isLeft ? -7 : 8}deg)` }}>
      <SongCard song={song} />
      <div style={{ marginTop: 24, borderRadius: 22, padding: "18px 22px", background: isLeft ? "rgba(88, 201, 255, 0.2)" : "rgba(255, 209, 91, 0.2)", border: `1px solid ${song.color}66`, fontSize: 24, fontWeight: 850, display: "flex", gap: 12, alignItems: "center" }}>
        {isLeft ? <Shield size={28} /> : <Flame size={28} />}
        {isLeft ? "Road Trip Anthem" : "Friday Night Opener"}
      </div>
    </div>
  );
}

function FloatingCard({ song, x, y, rotate, delay }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = ease(frame, delay, fps);

  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: progress * 0.9, transform: `translateY(${interpolate(progress, [0, 1], [90, 0])}px) rotate(${rotate}deg)` }}>
      <SongCard song={song} small />
    </div>
  );
}

function Callout({ x, y, progress, icon, children }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, height: 74, borderRadius: 24, padding: "0 24px", background: "rgba(246,243,234,0.95)", color: "#111316", display: "flex", alignItems: "center", gap: 16, fontSize: 24, fontWeight: 850, opacity: progress, transform: `translateY(${interpolate(progress, [0, 1], [26, 0])}px)`, boxShadow: "0 24px 70px rgba(0,0,0,0.25)" }}>
      {icon}
      {children}
    </div>
  );
}

function Pill({ x, y, scale, icon, children }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, minWidth: 320, height: 70, borderRadius: 999, padding: "0 28px", background: "#f7e58f", color: "#15120f", display: "flex", alignItems: "center", justifyContent: "center", gap: 14, fontSize: 24, fontWeight: 900, opacity: scale, transform: `scale(${interpolate(scale, [0, 1], [0.72, 1])})`, boxShadow: "0 20px 70px rgba(247, 229, 143, 0.28)" }}>
      {icon}
      {children}
    </div>
  );
}

function ReactionBurst({ x, y, scale }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, color: "#ff8094", opacity: scale, transform: `scale(${interpolate(scale, [0, 1], [0.4, 1.1])})` }}>
      <Heart size={72} fill="currentColor" />
    </div>
  );
}

function Avatar({ index }) {
  return <span style={{ width: 34, height: 34, borderRadius: 999, background: ["#ff8ea1", "#d7d9df", "#ffd15b", "#58c9ff", "#8be38b", "#15171a"][index], display: "inline-block" }} />;
}

function Background() {
  const frame = useCurrentFrame();
  const glow = interpolate(Math.sin(frame / 42), [-1, 1], [0.45, 0.78]);

  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 64, borderRadius: 48, border: "1px solid rgba(255,255,255,0.07)", boxShadow: `inset 0 0 160px rgba(159, 227, 255, ${glow * 0.12})` }} />
      <Users size={520} color="rgba(255,255,255,0.018)" style={{ position: "absolute", left: -70, top: 430 }} />
    </AbsoluteFill>
  );
}

function ease(frame, start, duration) {
  return interpolate(frame, [start, start + duration], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

function pop(frame, start, duration) {
  return interpolate(frame, [start, start + duration], [0, 1], {
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}
