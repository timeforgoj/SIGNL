import { useEffect, useMemo, useState } from "react";
import {
  Archive,
  BadgePlus,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Disc3,
  Download,
  Flame,
  Heart,
  Home,
  Instagram,
  ListMusic,
  Music2,
  PartyPopper,
  Play,
  Plus,
  Search,
  Send,
  Share2,
  Sparkles,
  Star,
  User,
  Users,
  X,
} from "lucide-react";
import {
  motionSystem,
  rarityFilters,
  visualClassForTag,
  visualLanguageNotes,
} from "./sgnlVisualLanguage.js";

const groups = [
  {
    id: "velvet",
    name: "Velvet Collective",
    status: "5 of 6 submitted",
    opensIn: "2d 17h",
    members: ["Avery", "Jordan", "Riley", "Sam", "Taylor", "You"],
    color: "red",
    line: "Friday's almost here.",
  },
  {
    id: "aux",
    name: "Aux Circle",
    status: "3 of 5 submitted",
    opensIn: "4d 08h",
    members: ["Mina", "Leo", "Chris", "Nia", "You"],
    color: "green",
    line: "Your friends are locking in.",
  },
  {
    id: "late",
    name: "Late Night Queue",
    status: "7 of 7 submitted",
    opensIn: "18h",
    members: ["Jay", "Noah", "Liv", "Cam", "Ari", "Sol", "You"],
    color: "blue",
    line: "One song. One pack. No skips.",
  },
];

const friends = [
  { name: "Avery", handle: "@avery.fm", status: "Submitted", color: "strawberry", genre: "Dream Pop", tag: "Aux Certified" },
  { name: "Jordan", handle: "@jordan", status: "Submitted", color: "sun", genre: "Alt R&B", tag: "Deep Cut" },
  { name: "Riley", handle: "@riley", status: "Submitted", color: "seagrass", genre: "Indie Rock", tag: "Repeat Offender" },
  { name: "Sam", handle: "@samplays", status: "Submitted", color: "cyan", genre: "Psych Pop", tag: "Gatekept" },
  { name: "Taylor", handle: "@tay", status: "Submitted", color: "slate", genre: "Folk", tag: "First Listen Flex" },
  { name: "You", handle: "@you", status: "Not submitted", color: "orange", genre: "Indie", tag: "Main Character" },
];

const songs = [
  {
    title: "Sweet Disposition",
    artist: "The Temper Trap",
    album: "Conditions",
    duration: "3:54",
    rarity: "Rare",
    funnyTag: "Main Character",
    genre: "Indie Rock",
    submittedBy: "You",
    related: "Phoenix, The Killers",
    vibe: "windows down, group chat yelling",
    gradient: "nocturne",
    accent: "var(--cerulean)",
    artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/71/12/6f/71126f46-82f3-65ce-4cbe-5a4f1afa6667/0044003198685_Cover.jpg/600x600bb.jpg",
    likes: 24,
  },
  {
    title: "Space Song",
    artist: "Beach House",
    album: "Depression Cherry",
    duration: "5:20",
    rarity: "Holographic",
    funnyTag: "Crying in Public",
    genre: "Dream Pop",
    submittedBy: "Avery",
    related: "Slowdive, Cocteau Twins",
    vibe: "floating home after midnight",
    gradient: "cherry",
    accent: "var(--strawberry)",
    artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/09/e0/d5/09e0d559-0682-f0f0-5e0c-3cd11e3114fd/beachhouse_depressioncherry_2400_300.jpg/600x600bb.jpg",
    likes: 18,
  },
  {
    title: "Intro",
    artist: "The xx",
    album: "xx",
    duration: "2:07",
    rarity: "Uncommon",
    funnyTag: "Deep Cut",
    genre: "Downtempo",
    submittedBy: "Jordan",
    related: "Jamie xx, Romy",
    vibe: "the walk into the party",
    gradient: "forest",
    accent: "var(--seagrass)",
    artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/28/44/8e/28448e14-19be-438b-bc9b-8c1d3f68f578/609008295069.png/600x600bb.jpg",
    likes: 31,
  },
  {
    title: "The Less I Know The Better",
    artist: "Tame Impala",
    album: "Currents",
    duration: "3:36",
    rarity: "Rare",
    funnyTag: "Certified Earworm",
    genre: "Psych Pop",
    submittedBy: "Sam",
    related: "MGMT, Pond",
    vibe: "everyone knows the bassline",
    gradient: "current",
    accent: "var(--carrot)",
    artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/a8/2e/b4/a82eb490-f30a-a321-461a-0383c88fec95/15UMGIM23316.rgb.jpg/600x600bb.jpg",
    likes: 42,
  },
  {
    title: "Get Lucky",
    artist: "Daft Punk ft. Pharrell",
    album: "Random Access Memories",
    duration: "6:09",
    rarity: "Epic",
    funnyTag: "Aux Certified",
    genre: "Dance",
    submittedBy: "Riley",
    related: "Justice, Chic",
    vibe: "instant living room dance floor",
    gradient: "chrome",
    accent: "var(--tangerine)",
    artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/e8/43/5f/e8435ffa-b6b9-b171-40ab-4ff3959ab661/886443919266.jpg/600x600bb.jpg",
    likes: 55,
  },
  {
    title: "Holocene",
    artist: "Bon Iver",
    album: "Bon Iver",
    duration: "5:37",
    rarity: "Uncommon",
    funnyTag: "Tiny Artist Alert",
    genre: "Folk",
    submittedBy: "Taylor",
    related: "Sufjan Stevens, Big Red Machine",
    vibe: "staring out a train window",
    gradient: "moss",
    accent: "var(--willow)",
    artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Video/3c/eb/40/mzi.zfpdfjal.jpg/600x600bb.jpg",
    likes: 16,
  },
];

const searchResults = [
  songs[0],
  songs[2],
  songs[3],
  songs[4],
  {
    title: "Mr. Brightside",
    artist: "The Killers",
    album: "Hot Fuss",
    duration: "3:42",
    rarity: "Common",
    funnyTag: "Repeat Offender",
    genre: "Alt Rock",
    submittedBy: "Search",
    related: "Franz Ferdinand, The Strokes",
    vibe: "everybody screaming the bridge",
    gradient: "ice",
    accent: "var(--blue-slate)",
    artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/11/64/9c/11649c80-2066-dba8-77a9-df7eecae26c1/17UM1IM06937.rgb.jpg/600x600bb.jpg",
    likes: 99,
  },
];

function songForFriend(friendName) {
  return songs.find((song) => song.submittedBy === friendName) ?? songs[0];
}

const ritualSubmissions = [
  { friend: "George", song: songs[0], status: "Submitted" },
  { friend: "Jordan", song: songs[1], status: "Submitted" },
  { friend: "Riley", song: songs[5], status: "Submitted" },
  { friend: "Sam", song: songs[3], status: "Submitted" },
  { friend: "Taylor", song: songs[2], status: "Submitted" },
  { friend: "Avery", song: songs[4], status: "Submitted" },
];

const ritualReactions = ["❤️", "🔥", "😭", "🤯"];

const navItems = [
  { key: "ritual", label: "Ritual", icon: Sparkles },
  { key: "artwork", label: "Art", icon: Disc3 },
  { key: "home", label: "Home", icon: Home },
  { key: "drop", label: "Drop", icon: CalendarDays },
  { key: "binder", label: "Binder", icon: Archive },
  { key: "friends", label: "Friends", icon: Users },
  { key: "profile", label: "Profile", icon: User },
];

export function App() {
  const [activeTab, setActiveTab] = useState("ritual");
  const [activeGroupId, setActiveGroupId] = useState(groups[0].id);
  const [selectedSong, setSelectedSong] = useState(songs[1]);
  const [submittedSong, setSubmittedSong] = useState(null);
  const [ritualStep, setRitualStep] = useState("submit");
  const [revealedCount, setRevealedCount] = useState(1);
  const [cardFace, setCardFace] = useState("back");
  const [isCardFlipping, setIsCardFlipping] = useState(false);
  const [canFlipCard, setCanFlipCard] = useState(false);
  const [frontRevealPhase, setFrontRevealPhase] = useState(0);
  const [isAdvancingCard, setIsAdvancingCard] = useState(false);
  const [likedCards, setLikedCards] = useState([]);
  const [cardReactions, setCardReactions] = useState({});
  const [reactionBursts, setReactionBursts] = useState({});
  const [playlistExported, setPlaylistExported] = useState(false);
  const [savedToBinder, setSavedToBinder] = useState(false);
  const [isInspecting, setIsInspecting] = useState(false);
  const [isOpeningPack, setIsOpeningPack] = useState(false);
  const [binderScope, setBinderScope] = useState("my");
  const [rarityFilter, setRarityFilter] = useState("All");
  const [isPlaying, setIsPlaying] = useState(false);

  const activeGroup = groups.find((group) => group.id === activeGroupId) ?? groups[0];
  const visibleCards = useMemo(() => {
    if (rarityFilter === "All") return songs;
    return songs.filter((song) => song.funnyTag === rarityFilter);
  }, [rarityFilter]);
  const isCinematicReveal = activeTab === "ritual" && ["opening", "reveal"].includes(ritualStep);

  useEffect(() => {
    if (ritualStep !== "reveal" || cardFace !== "back" || isCardFlipping) {
      setCanFlipCard(false);
      return undefined;
    }

    const revealPause = window.setTimeout(() => setCanFlipCard(true), 720);
    return () => window.clearTimeout(revealPause);
  }, [cardFace, isCardFlipping, revealedCount, ritualStep]);

  useEffect(() => {
    if (ritualStep !== "reveal" || cardFace !== "front" || isCardFlipping) {
      setFrontRevealPhase(0);
      return undefined;
    }

    setFrontRevealPhase(0);
    const phaseDelays = revealedCount === 1
      ? [120, 620, 980, 1240, 1620, 1980]
      : [0, 170, 330, 470, 680, 880];
    const phaseTimers = phaseDelays.map((delay, index) => (
      window.setTimeout(() => setFrontRevealPhase(index + 1), delay)
    ));

    return () => phaseTimers.forEach((timer) => window.clearTimeout(timer));
  }, [cardFace, isCardFlipping, revealedCount, ritualStep]);

  const inspectSong = (song) => {
    setSelectedSong(song);
    setIsInspecting(true);
  };

  const openPack = () => {
    setIsOpeningPack(true);
    setTimeout(() => {
      setSelectedSong(songs[1]);
      setIsInspecting(true);
    }, 520);
  };

  const startRitualPackOpen = () => {
    setRitualStep("opening");
    setRevealedCount(0);
    setCardFace("back");
    setIsCardFlipping(false);
    setCanFlipCard(false);
    setFrontRevealPhase(0);
    setIsAdvancingCard(false);
    setTimeout(() => {
      setRitualStep("reveal");
      setRevealedCount(1);
      setCardFace("back");
    }, 3300);
  };

  const flipRitualCard = () => {
    if (isCardFlipping || !canFlipCard) return;
    setIsCardFlipping(true);
    setCanFlipCard(false);
    setTimeout(() => {
      setCardFace("front");
      setIsCardFlipping(false);
    }, 620);
  };

  const reactToRitualCard = (title, reaction) => {
    setCardReactions((current) => ({
      ...current,
      [title]: current[title] === reaction ? null : reaction,
    }));
    setReactionBursts((current) => ({
      ...current,
      [title]: { reaction, id: Date.now() },
    }));
    setLikedCards((current) => (current.includes(title) ? current : [...current, title]));
  };

  const revealNextRitualCard = () => {
    if (isAdvancingCard) return;
    setIsAdvancingCard(true);
    window.setTimeout(() => {
      setRevealedCount((count) => Math.min(count + 1, ritualSubmissions.length));
      setCardFace("front");
      setIsCardFlipping(false);
      setCanFlipCard(false);
      setFrontRevealPhase(0);
    }, 240);
    window.setTimeout(() => setIsAdvancingCard(false), 520);
  };

  const renderScreen = () => {
    if (isInspecting) {
      return (
        <CardDetailScreen
          song={selectedSong}
          isPlaying={isPlaying}
          onPlay={() => setIsPlaying((value) => !value)}
          onClose={() => {
            setIsInspecting(false);
            setIsOpeningPack(false);
          }}
        />
      );
    }

    if (activeTab === "drop") {
      return (
        <DropScreen
          group={activeGroup}
          submittedSong={submittedSong}
          isOpeningPack={isOpeningPack}
          onOpenPack={openPack}
          onSubmit={() => setActiveTab("submit")}
        />
      );
    }

    if (activeTab === "binder") {
      return (
        <BinderScreen
          scope={binderScope}
          onScope={setBinderScope}
          rarity={rarityFilter}
          onRarity={setRarityFilter}
          cards={visibleCards}
          onOpenCard={inspectSong}
        />
      );
    }

    if (activeTab === "submit") {
      return (
        <SubmitScreen
          selectedSong={submittedSong ?? songs[0]}
          onPick={setSubmittedSong}
          onConfirm={() => setActiveTab("drop")}
        />
      );
    }

    if (activeTab === "friends") return <FriendsScreen group={activeGroup} />;
    if (activeTab === "profile") return <ProfileScreen submittedSong={submittedSong} onOpenCard={inspectSong} />;
    if (activeTab === "artwork") return <ArtworkSystemScreen onOpenCard={inspectSong} onGoDrop={() => setActiveTab("drop")} />;
    if (activeTab === "ritual") {
      return (
        <WeeklyRitualScreen
          step={ritualStep}
          revealedCount={revealedCount}
          cardFace={cardFace}
          isCardFlipping={isCardFlipping}
          canFlipCard={canFlipCard}
          frontRevealPhase={frontRevealPhase}
          isAdvancingCard={isAdvancingCard}
          likedCards={likedCards}
          cardReactions={cardReactions}
          reactionBursts={reactionBursts}
          playlistExported={playlistExported}
          savedToBinder={savedToBinder}
          onSubmitSong={() => {
            setSubmittedSong(songs[0]);
            setRitualStep("hidden");
          }}
          onFridayReveal={() => setRitualStep("friday")}
          onOpenPack={startRitualPackOpen}
          onAssignRarity={() => {
            setRitualStep("reveal");
            setRevealedCount(1);
            setCardFace("back");
            setIsCardFlipping(false);
            setCanFlipCard(false);
            setFrontRevealPhase(0);
            setIsAdvancingCard(false);
          }}
          onFlipCard={flipRitualCard}
          onRevealNext={revealNextRitualCard}
          onReactCard={reactToRitualCard}
          onExportPlaylist={() => {
            setPlaylistExported(true);
          }}
          onSaveBinder={() => {
            setSavedToBinder(true);
            setRitualStep("binder");
          }}
          onViewBinder={() => {
            setSavedToBinder(true);
            setActiveTab("binder");
          }}
          onReset={() => {
            setSubmittedSong(null);
            setRitualStep("submit");
            setRevealedCount(0);
            setCardFace("back");
            setIsCardFlipping(false);
            setCanFlipCard(false);
            setFrontRevealPhase(0);
            setIsAdvancingCard(false);
            setLikedCards([]);
            setCardReactions({});
            setReactionBursts({});
            setPlaylistExported(false);
            setSavedToBinder(false);
          }}
        />
      );
    }

    return (
      <HomeScreen
        activeGroupId={activeGroupId}
        onGroupChange={setActiveGroupId}
        onGoDrop={() => setActiveTab("drop")}
        onSubmit={() => setActiveTab("submit")}
      />
    );
  };

  return (
    <main className={`app-stage ${isCinematicReveal ? "cinematic-mode" : ""}`}>
      <section className="phone-shell" aria-label="SGNL app prototype">
        <div className={`phone-screen ${isCinematicReveal ? "cinematic-phone-screen" : ""}`}>
          {!isCinematicReveal && <StatusBar />}
          <div className="screen-scroll">{renderScreen()}</div>
          {!isCinematicReveal && !isInspecting && activeTab !== "submit" && <TabBar active={activeTab} onChange={setActiveTab} />}
        </div>
      </section>
      {!isCinematicReveal && <aside className="desktop-context" aria-label="Design direction">
        <VisualLanguageAside />
      </aside>}
    </main>
  );
}

function WeeklyRitualScreen({
  step,
  revealedCount,
  cardFace,
  isCardFlipping,
  canFlipCard,
  frontRevealPhase,
  isAdvancingCard,
  likedCards,
  cardReactions,
  reactionBursts,
  playlistExported,
  savedToBinder,
  onSubmitSong,
  onFridayReveal,
  onOpenPack,
  onAssignRarity,
  onFlipCard,
  onRevealNext,
  onReactCard,
  onExportPlaylist,
  onSaveBinder,
  onViewBinder,
  onReset,
}) {
  const submitted = step !== "submit";
  const fridayAvailable = ["friday", "opening", "rarity", "reveal", "playlist", "binder"].includes(step);
  const activeEntry = ritualSubmissions[Math.max(0, revealedCount - 1)];
  const allRevealed = revealedCount >= ritualSubmissions.length;
  const cardRevealComplete = cardFace === "front" && frontRevealPhase >= 6;
  const finalCardReady = allRevealed && cardRevealComplete;
  const isCinematic = ["opening", "reveal"].includes(step);

  return (
    <section className={`screen ritual-screen ritual-${step} ${isCinematic ? "cinematic-reveal-screen" : ""}`}>
      {!isCinematic && <AppHeader title="Friday Ritual" subtitle="Validate the weekly loop." action={<AvatarStack names={["George", "Jordan", "Riley"]} />} />}

      {!isCinematic && <section className="ritual-progress" aria-label="Weekly ritual progress">
        {["Submit", "Hidden", "Friday", "Open", "Rarity", "React", "Export", "Binder"].map((item, index) => (
          <span className={ritualStepIndex(step) >= index ? "active" : ""} key={item}>{item}</span>
        ))}
      </section>}

      {step === "submit" && (
        <section className="ritual-panel submit-ritual-panel">
          <div>
            <p>Your pick</p>
            <h2>Submit one song for Velvet Collective.</h2>
            <span>George is about to submit Sweet Disposition.</span>
          </div>
          <RitualSongRow entry={ritualSubmissions[0]} />
          <SGNLButton onClick={onSubmitSong} icon={Send}>Submit Sweet Disposition</SGNLButton>
        </section>
      )}

      {step === "hidden" && (
        <section className="ritual-panel hidden-ritual-panel">
          <h2>Your submission is hidden.</h2>
          <p>Everyone can see George submitted. Nobody can see the song until Friday.</p>
          <HiddenSubmissionList submitted={submitted} />
          <SGNLButton onClick={onFridayReveal} icon={CalendarDays}>Jump to Friday Reveal</SGNLButton>
        </section>
      )}

      {step === "friday" && (
        <section className="ritual-panel friday-ritual-panel">
          <h2>Friday pack is ready.</h2>
          <p>6 friends submitted hidden songs. Tap the weekly pack to open it and reveal one collectible music card at a time.</p>
          <RitualPack available={fridayAvailable} opening={false} onOpen={onOpenPack} />
        </section>
      )}

      {step === "opening" && (
        <section className="ritual-panel friday-ritual-panel cinematic-pack-stage">
          <p className="cinematic-kicker">Velvet Collective · Week 07</p>
          <RitualPack available opening />
        </section>
      )}

      {step === "reveal" && (
        <section className="ritual-panel reveal-ritual-panel cinematic-card-stage">
          <div className="ritual-section-header">
            <div>
              <p>{finalCardReady ? "Pack complete" : cardRevealComplete ? "Tap top card" : cardFace === "front" ? "Revealing pick" : isCardFlipping ? "Deck flip" : canFlipCard ? "Tap the deck" : "Deck ready"}</p>
              <h2>Card {revealedCount} of {ritualSubmissions.length}</h2>
            </div>
          </div>
          {activeEntry && (
            <PackRevealStage
              entry={activeEntry}
              cardNumber={revealedCount}
              totalCards={ritualSubmissions.length}
              face={cardFace}
              isFlipping={isCardFlipping}
              canFlip={canFlipCard}
              frontRevealPhase={frontRevealPhase}
              isAdvancing={isAdvancingCard}
              canAdvance={cardRevealComplete && !allRevealed}
              reaction={cardReactions[activeEntry.song.title]}
              reactionBurst={reactionBursts[activeEntry.song.title]}
              onFlip={onFlipCard}
              onAdvance={onRevealNext}
              onReact={(reaction) => onReactCard(activeEntry.song.title, reaction)}
            />
          )}
          {finalCardReady && (
            <div className="ritual-action-stack">
              <div>
                <h3>Pack complete.</h3>
                <p>{likedCards.length} reaction{likedCards.length === 1 ? "" : "s"} added. Save the discoveries or run it back.</p>
              </div>
              <SGNLButton onClick={onExportPlaylist} icon={Download}>
                {playlistExported ? "Playlist Exported" : "Export Playlist"}
              </SGNLButton>
              <SGNLButton onClick={onViewBinder} icon={Archive}>View Binder</SGNLButton>
              <button className="share-pack-button" type="button"><Share2 size={18} /> Share Pack</button>
              <button onClick={onReset} type="button">Replay Opening</button>
              <PackSummaryGrid entries={ritualSubmissions} reactions={cardReactions} />
            </div>
          )}
        </section>
      )}

      {step === "playlist" && (
        <section className="ritual-panel playlist-ritual-panel">
          <h2>Playlist exported.</h2>
          <p>SGNL: Velvet Collective now has this week’s revealed songs. Duplicate tracks were skipped.</p>
          <div className="exported-playlist">
            {ritualSubmissions.map((entry) => <RitualSongRow entry={entry} compact key={entry.friend} />)}
          </div>
          <div className="ritual-button-row">
            <button onClick={onReset} type="button">Replay Opening</button>
            <SGNLButton onClick={onSaveBinder} icon={Archive}>Save Cards to Binder</SGNLButton>
          </div>
        </section>
      )}

      {step === "binder" && (
        <section className="ritual-panel binder-ritual-panel">
          <h2>Saved to binder.</h2>
          <p>Your Friday pack is now part of your music history.</p>
          <div className="ritual-binder-preview">
            {ritualSubmissions.map((entry) => <SongCard song={entry.song} key={entry.friend} onClick={() => {}} />)}
          </div>
          <div className="ritual-button-row">
            <button onClick={onReset} type="button">Restart Ritual</button>
            <SGNLButton onClick={onViewBinder} icon={Archive}>View Binder</SGNLButton>
          </div>
          <button className="share-pack-button" type="button"><Share2 size={18} /> Share Pack</button>
        </section>
      )}

      {!isCinematic && <section className="ritual-state-card">
        <strong>Current state</strong>
        <span>Submitted: {submitted ? "Yes, hidden" : "No"}</span>
        <span>Friday available: {fridayAvailable ? "Yes" : "No"}</span>
        <span>Rarity: {ritualStepIndex(step) >= ritualStepIndex("rarity") ? "Assigned" : "Pending"}</span>
        <span>Cards revealed: {step === "reveal" || step === "playlist" || step === "binder" ? revealedCount : 0}</span>
        <span>Playlist: {playlistExported ? "Exported" : "Not exported"}</span>
        <span>Binder: {savedToBinder ? "Saved" : "Not saved"}</span>
      </section>}
    </section>
  );
}

function ritualStepIndex(step) {
  const order = {
    submit: 0,
    hidden: 1,
    friday: 2,
    opening: 3,
    rarity: 4,
    reveal: 5,
    playlist: 6,
    binder: 7,
  };
  return order[step] ?? 0;
}

function HiddenSubmissionList({ submitted }) {
  return (
    <div className="hidden-submission-list">
      {ritualSubmissions.map((entry) => (
        <article className="hidden-submission-card" key={entry.friend}>
          <div className="hidden-art-placeholder" aria-hidden="true"><Music2 size={22} /></div>
          <div>
            <strong>{entry.friend}</strong>
            <span>{entry.friend === "George" && submitted ? "Submitted your hidden song" : "Submitted hidden song"}</span>
          </div>
          <Check size={18} />
        </article>
      ))}
    </div>
  );
}

function RitualPack({ available, opening, onOpen }) {
  const Component = onOpen ? "button" : "div";
  return (
    <Component className={`ritual-pack ${onOpen ? "tappable" : ""} ${available ? "available" : ""} ${opening ? "opening" : ""}`} onClick={onOpen} type={onOpen ? "button" : undefined}>
      <span className="pack-depth-glow" aria-hidden="true"></span>
      <div className="ritual-pack-covers">
        {ritualSubmissions.map((entry) => <AlbumArt song={entry.song} key={entry.friend} />)}
      </div>
      <div>
        <span>SGNL: Velvet Collective</span>
        <strong>{available ? "Friday pack unlocked" : "Hidden until Friday"}</strong>
        <small>Week 07 · {ritualSubmissions.length} cards · <em>Tap to open</em></small>
      </div>
      {opening && (
        <>
          <span className="pack-top-lip" aria-hidden="true"></span>
          <span className="pack-torn-mouth" aria-hidden="true"></span>
          <span className="pack-crinkle one" aria-hidden="true"></span>
          <span className="pack-crinkle two" aria-hidden="true"></span>
        </>
      )}
      {opening && <span className="pack-emerging-card" aria-hidden="true"></span>}
    </Component>
  );
}

function PackRevealStage({ entry, cardNumber, totalCards, face, isFlipping, canFlip, frontRevealPhase, isAdvancing, canAdvance, reaction, reactionBurst, onFlip, onAdvance, onReact }) {
  return (
    <section className={`pack-reveal-stage face-${face} ${isFlipping ? "is-flipping" : ""} ${isAdvancing ? "is-advancing-card" : ""}`}>
      {face === "back" && !isFlipping ? (
        <button className="music-card-back deck-card-back" disabled={!canFlip} onClick={onFlip} type="button">
          <span>SGNL</span>
          <strong>Weekly Music Deck</strong>
          <small>Velvet Collective · Week 07</small>
          <b>{String(cardNumber).padStart(2, "0")}/{String(totalCards).padStart(2, "0")}</b>
          <em>{canFlip ? "Tap deck to reveal" : "Deck loading..."}</em>
        </button>
      ) : isFlipping ? (
        <div className="music-card-back deck-card-back music-card-flipping" aria-live="polite">
          <span>SGNL</span>
          <strong>Flipping the deck...</strong>
          <small>Velvet Collective · Week 07</small>
          <b>{String(cardNumber).padStart(2, "0")}/{String(totalCards).padStart(2, "0")}</b>
        </div>
      ) : (
        <RitualRevealCard
          entry={entry}
          cardNumber={cardNumber}
          totalCards={totalCards}
          revealPhase={frontRevealPhase}
          canAdvance={canAdvance}
          reaction={reaction}
          reactionBurst={reactionBurst}
          onAdvance={onAdvance}
          onReact={onReact}
        />
      )}
    </section>
  );
}

function RitualRevealCard({ entry, cardNumber, totalCards, revealPhase, canAdvance, reaction, reactionBurst, onAdvance, onReact }) {
  const handleCardClick = (event) => {
    if (!canAdvance || event.target.closest("button")) return;
    onAdvance();
  };

  const handleCardKeyDown = (event) => {
    if (!canAdvance || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    onAdvance();
  };

  return (
    <div className={`ritual-reveal-shell phase-${revealPhase} ${canAdvance ? "can-advance" : ""}`}>
      <article
        className="ritual-reveal-card"
        onClick={handleCardClick}
        onKeyDown={handleCardKeyDown}
        role={canAdvance ? "button" : undefined}
        tabIndex={canAdvance ? 0 : undefined}
      >
        <div className="collector-meta">
          <span>Velvet Collective, Week 07</span>
          <b>{String(cardNumber).padStart(2, "0")}/{String(totalCards).padStart(2, "0")}</b>
        </div>
        {revealPhase >= 1 && <span className="friend-reveal">{possessive(entry.friend)} Pick</span>}
        {revealPhase >= 2 ? <AlbumArt song={entry.song} /> : <div className="album-reveal-placeholder" aria-hidden="true"></div>}
        <div className="ritual-reveal-copy">
          {revealPhase >= 3 && <h3>{entry.song.title}</h3>}
          {revealPhase >= 4 && <p>{entry.song.artist}</p>}
          {revealPhase >= 4 && <button className="audio-preview-button" onClick={(event) => event.stopPropagation()} type="button"><Play size={15} fill="currentColor" /> Preview</button>}
          {revealPhase >= 5 && (
            <div className="rarity-reveal-row">
              <FunnyRarityTag tag={entry.song.funnyTag} />
              <span><Heart size={15} fill="currentColor" /> {entry.song.likes + (reaction ? 1 : 0)}</span>
            </div>
          )}
        </div>
      </article>
      <div className="ritual-reveal-controls">
        {revealPhase >= 6 && (
          <div className="reaction-buttons" aria-label="React to card">
            {ritualReactions.map((item) => (
              <button
                className={reaction === item ? "selected" : ""}
                onClick={(event) => {
                  event.stopPropagation();
                  onReact(item);
                }}
                type="button"
                key={item}
              >
                {item}
              </button>
            ))}
          </div>
        )}
        {revealPhase >= 6 && reactionBurst?.reaction && <span className="reaction-burst" key={reactionBurst.id}>{reactionBurst.reaction}</span>}
        {canAdvance && <span className="tap-card-prompt">Tap card for next</span>}
      </div>
    </div>
  );
}

function PackSummaryGrid({ entries, reactions }) {
  const reactionTotal = Object.values(reactions).filter(Boolean).length;
  return (
    <section className="pack-summary-grid" aria-label="Revealed pack summary">
      <div>
        <h4>Week 07 pack</h4>
        <span>{entries.length} cards revealed · {reactionTotal} reaction{reactionTotal === 1 ? "" : "s"}</span>
      </div>
      <div>
        {entries.map((entry, index) => (
          <article key={entry.friend}>
            <AlbumArt song={entry.song} />
            <b>{String(index + 1).padStart(2, "0")}</b>
            <strong>{entry.song.title}</strong>
            <span>{entry.friend}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function possessive(name) {
  return name.endsWith("s") ? `${name}'` : `${name}'s`;
}

function RitualSongRow({ entry, compact = false }) {
  return (
    <article className={`ritual-song-row ${compact ? "compact" : ""}`}>
      <AlbumArt song={entry.song} />
      <div>
        <strong>{entry.song.title}</strong>
        <span>{entry.song.artist}</span>
        <small>{entry.friend}</small>
      </div>
    </article>
  );
}

function ArtworkSystemScreen({ onOpenCard, onGoDrop }) {
  return (
    <section className="screen artwork-system-screen">
      <AppHeader title="Album Art System" subtitle="Music as SGNL's primary visual language." action={<AvatarStack names={["Avery", "Jordan", "Riley"]} />} />
      <section className="artwork-hero-board">
        <div className="artwork-hero-copy">
          <p>Every Friday, your friend group reveals hidden songs.</p>
          <h2>Music should carry the product.</h2>
        </div>
        <div className="artwork-hero-grid">
          {songs.slice(0, 6).map((song) => <AlbumArt song={song} key={song.title} />)}
        </div>
      </section>

      <section className="artwork-section">
        <SectionHeading title="Weekly Pack" body="Before reveal, covers are hidden. The anticipation comes from who submitted and what is waiting." />
        <button className="artwork-pack-preview" onClick={onGoDrop} type="button">
          <div className="hidden-cover-stack" aria-hidden="true">
            {songs.slice(0, 6).map((song) => <AlbumArt song={song} key={song.title} />)}
          </div>
          <div>
            <span>Velvet Collective</span>
            <strong>6 hidden songs</strong>
            <small>Opens Friday</small>
          </div>
        </button>
      </section>

      <section className="artwork-section">
        <SectionHeading title="Song Cards" body="The collectible object is the song: cover first, then title, artist, friend, rarity, likes, and week." />
        <div className="artwork-card-grid">
          {songs.slice(0, 4).map((song) => <SongCard song={song} key={song.title} onClick={() => onOpenCard(song)} />)}
        </div>
      </section>

      <section className="artwork-section">
        <SectionHeading title="Friend Groups" body="Groups should feel like people sharing taste, not administrative containers." />
        <div className="artwork-friend-grid">
          {friends.slice(0, 4).map((friend) => <MusicIdentityTile friend={friend} key={friend.name} />)}
        </div>
      </section>

      <section className="artwork-section">
        <SectionHeading title="Music Identity" body="Profiles should be shareable taste pages built from favorite discoveries and repeated patterns." />
        <div className="artwork-profile-preview">
          <FriendAvatar friend={friends[5]} large />
          <div>
            <h3>George Moss</h3>
            <p>Indie Rock · Dream Pop · Dance</p>
          </div>
          <div className="profile-cover-strip">
            {[songs[0], songs[4], songs[1], songs[2]].map((song) => <AlbumArt song={song} key={song.title} />)}
          </div>
        </div>
      </section>
    </section>
  );
}

function SectionHeading({ title, body }) {
  return (
    <header className="section-heading">
      <h3>{title}</h3>
      <p>{body}</p>
    </header>
  );
}

function MusicIdentityTile({ friend }) {
  const recentSong = songForFriend(friend.name);
  return (
    <article className="music-identity-tile">
      <AlbumArt song={recentSong} />
      <div>
        <FriendAvatar friend={friend} />
        <strong>{friend.name}</strong>
        <span>{friend.genre}</span>
        <small>{recentSong.title}</small>
      </div>
    </article>
  );
}

function VisualLanguageAside() {
  return (
    <>
      <p className="brand-kicker">SGNL direction</p>
      <h1>Music is the interface.</h1>
      <p>{visualLanguageNotes.philosophy} Album art, friends, packs, and song cards should carry the experience.</p>
      <div className="aside-art-stack" aria-label="Album artwork system">
        {songs.slice(0, 5).map((song) => <AlbumArt song={song} key={song.title} />)}
      </div>
      <div className="context-grid">
        <span>Core objects</span>
        <strong>Friend groups, weekly packs, song cards, and music identity profiles.</strong>
        <span>Motion language</span>
        <strong>{motionSystem.map((motion) => motion.name).join(", ")}</strong>
      </div>
    </>
  );
}

function StatusBar() {
  return (
    <div className="status-bar">
      <strong>9:41</strong>
      <span>
        <i></i>
        <i></i>
        <i></i>
      </span>
    </div>
  );
}

function TabBar({ active, onChange }) {
  return (
    <nav className="tab-bar" aria-label="Primary navigation">
      {navItems.map(({ key, label, icon: Icon }) => (
        <button className={active === key ? "active" : ""} key={key} onClick={() => onChange(key)} type="button">
          <Icon size={23} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}

function HomeScreen({ activeGroupId, onGroupChange, onGoDrop, onSubmit }) {
  return (
    <section className="screen home-screen poster-field">
      <AppHeader title="SGNL" subtitle="Drop your repeat." action={<FriendAvatar friend={friends[5]} />} />
      <HeroCopy />
      <GroupSwitcher activeGroupId={activeGroupId} onGroupChange={onGroupChange} onGoDrop={onGoDrop} />
      <SGNLButton onClick={onSubmit} icon={Music2}>Submit Your Song</SGNLButton>
      <PackOpeningTeaser onOpen={onGoDrop} />
      <BattleComingSoonCard />
    </section>
  );
}

function HeroCopy() {
  return (
    <section className="hero-copy">
      <div className="hero-art-wall" aria-label="This week's hidden song covers">
        {songs.slice(0, 5).map((song) => <AlbumArt song={song} key={song.title} />)}
      </div>
      <p>Every Friday, your friend group reveals hidden songs.</p>
      <h2 aria-label="Your friends picked music.">
        <span>Your friends</span>
        <span>picked music.</span>
      </h2>
      <div className="hero-countdown-strip" aria-label="Friday reveal countdown">
        <span>02</span>
        <small>days</small>
        <span>17</span>
        <small>hrs</small>
        <span>43</span>
        <small>mins</small>
      </div>
      <AvatarStack names={friends.slice(0, 5).map((friend) => friend.name)} />
    </section>
  );
}

function GroupSwitcher({ activeGroupId, onGroupChange, onGoDrop }) {
  return (
    <section className="group-switcher" aria-label="Groups">
      {groups.map((group) => (
        <GroupCard
          group={group}
          isActive={group.id === activeGroupId}
          key={group.id}
          onSelect={() => onGroupChange(group.id)}
          onGoDrop={onGoDrop}
        />
      ))}
    </section>
  );
}

function GroupCard({ group, isActive, onSelect, onGoDrop }) {
  return (
    <article className={`sgnl-card group-card ${group.color} ${isActive ? "active" : ""}`} onClick={onSelect}>
      <div className="group-art-strip">
        {group.members.slice(0, 4).map((member) => <AlbumArt song={songForFriend(member)} key={member} />)}
      </div>
      <div className="card-row">
        <div>
          <h3>{group.name}</h3>
          <p>{group.line}</p>
        </div>
        <AvatarStack names={group.members.slice(0, 4)} />
      </div>
      <div className="progress-block">
        <span>{group.status}</span>
        <ProgressBar value={group.status.startsWith("5") ? 83 : group.status.startsWith("7") ? 100 : 60} />
      </div>
      <div className="card-row footer">
        <span><Clock3 size={15} /> Opens in {group.opensIn}</span>
        <button onClick={(event) => { event.stopPropagation(); onGoDrop(); }} type="button">Go to Drop</button>
      </div>
    </article>
  );
}

function DropScreen({ group, submittedSong, isOpeningPack, onOpenPack, onSubmit }) {
  const ready = Boolean(submittedSong);

  return (
    <section className="screen drop-screen pack-field">
      <AppHeader title={group.name} subtitle="6 friends · Weekly music pack" action={<AvatarStack names={group.members.slice(0, 3)} />} />
      <CountdownModule />
      <PackPreview ready={ready} isOpening={isOpeningPack} onOpenPack={onOpenPack} group={group} />
      <RollingPlaylistCard group={group} />
      <SubmissionPanel />
      <div className="sticky-cta">
        <SGNLButton onClick={ready ? onOpenPack : onSubmit} icon={ready ? PartyPopper : Music2}>
          {ready ? "Open Friday Pack" : "Submit Your Song"}
        </SGNLButton>
        <p>You can only submit one song per week.</p>
      </div>
    </section>
  );
}

function CountdownModule() {
  return (
    <section className="countdown-card">
      <span>Pack opens in</span>
      <strong>02 : 17 : 43 : 59</strong>
      <small>Days&nbsp;&nbsp; Hrs&nbsp;&nbsp; Mins&nbsp;&nbsp; Secs</small>
    </section>
  );
}

function PackPreview({ ready, isOpening, onOpenPack, group }) {
  return (
    <button className={`pack-preview ${ready ? "ready" : ""} ${isOpening ? "opening" : ""}`} onClick={ready ? onOpenPack : undefined} type="button">
      {isOpening && <span className="confetti-burst"></span>}
      <FoilPack group={group} />
      {!ready && <span className="pack-helper">Submit first to unlock your reveal.</span>}
    </button>
  );
}

function FoilPack({ group }) {
  return (
    <div className={`foil-pack ${group.color}`}>
      <span className="pack-crimp pack-crimp-top"></span>
      <span className="pack-crimp pack-crimp-bottom"></span>
      <span className="pack-side-seam"></span>
      <span className="pack-shine"></span>
      <div className="pack-top">
        <span>SGNL</span>
        <b>Vol. 07</b>
      </div>
      <div className="sticker-row">
        <FunnyRarityTag tag="Fresh Drop" />
        <span className="smiley">♪</span>
      </div>
      <span className="pack-doodle doodle-a">✦</span>
      <span className="pack-doodle doodle-b">★</span>
      <span className="pack-doodle doodle-c">♫</span>
      <span className="pack-sticker hidden-sticker">Hidden songs</span>
      <h2 aria-label={group.name}>{group.name.split(" ").map((word) => <span key={word}>{word}</span>)}</h2>
      <div className="pack-bottom-copy">
        <p>Weekly Music Pack</p>
        <strong>6 songs · 6 cards</strong>
        <small>Opens Friday</small>
      </div>
      <span className="pack-barcode" aria-hidden="true"></span>
    </div>
  );
}

function SubmissionPanel() {
  return (
    <section className="sgnl-card submission-panel">
      <div className="card-row">
        <div>
          <h3>5 of 6 submitted</h3>
          <p>Submissions are hidden standard cards until reveal.</p>
        </div>
        <span className="status-badge">Almost there</span>
      </div>
      {friends.map((friend) => <SubmissionStatusRow friend={friend} key={friend.name} />)}
    </section>
  );
}

function RollingPlaylistCard({ group }) {
  return (
    <section className="sgnl-card rolling-playlist-card">
      <div>
        <ListMusic size={24} />
        <h3>SGNL: {group.name}</h3>
        <p>One rolling playlist per connected platform. Friday reveal appends this week's songs and skips duplicate tracks.</p>
      </div>
      <span>Apple Music · Spotify</span>
    </section>
  );
}

function SubmissionStatusRow({ friend }) {
  const pending = friend.status === "Not submitted";
  const recentSong = songForFriend(friend.name);

  return (
    <div className={`submission-row ${pending ? "needs-action" : ""}`}>
      <span className="sealed-card-mark" aria-hidden="true"></span>
      <FriendAvatar friend={friend} />
      <div>
        <strong>{friend.name}</strong>
        <span>{pending ? "Your sealed card is waiting" : "Sealed card locked"}</span>
      </div>
      {!pending && <AlbumArt song={recentSong} />}
      <b>{pending ? "Not yet" : "Submitted"}</b>
      {pending ? <Plus size={18} /> : <Check size={18} />}
    </div>
  );
}

function BinderScreen({ scope, onScope, rarity, onRarity, cards, onOpenCard }) {
  return (
    <section className="screen binder-screen scrapbook-field">
      <AppHeader title="Collection" subtitle="Songs your friends put you on." action={<SearchButton />} />
      <CollectionHero cards={songs.slice(0, 4)} />
      <SegmentedControl value={scope} options={[["my", "My Cards"], ["group", "Group Binder"]]} onChange={onScope} />
      <div className="filter-pills">
        {rarityFilters.map((filter) => (
          <FilterPill active={rarity === filter} key={filter} onClick={() => onRarity(filter)}>
            {filter}
          </FilterPill>
        ))}
      </div>
      <div className="secondary-filter-row">
        <FilterPill>By group</FilterPill>
        <FilterPill>By friend</FilterPill>
        <FilterPill>By genre</FilterPill>
        <FilterPill>Newest</FilterPill>
      </div>
      {cards.length ? <BinderGrid cards={cards} onOpenCard={onOpenCard} /> : <EmptyState title="No cards yet" body="Open a Friday pack to start your binder." />}
    </section>
  );
}

function CollectionHero({ cards }) {
  return (
    <section className="collection-hero">
      <div>
        {cards.map((song) => <AlbumArt song={song} key={song.title} />)}
      </div>
      <p>6 discoveries saved from Velvet Collective</p>
    </section>
  );
}

function BinderGrid({ cards, onOpenCard }) {
  return (
    <div className="binder-grid">
      {cards.map((song) => <SongCard song={song} key={song.title} onClick={() => onOpenCard(song)} />)}
    </div>
  );
}

function SongCard({ song, onClick }) {
  return (
    <button className={`song-card collectible-card ${visualClassForTag(song.funnyTag)}`} onClick={onClick} type="button">
      <span className="collector-number">WK 07</span>
      <AlbumArt song={song} />
      <FunnyRarityTag tag={song.funnyTag} />
      <strong>{song.title}</strong>
      <small>{song.artist}</small>
      <em className="pack-origin">From Velvet Collective</em>
      <div className="song-card-meta">
        <FriendAvatar friend={friends.find((friend) => friend.name === song.submittedBy) ?? friends[0]} />
        <span><Heart size={14} fill="currentColor" /> {song.likes}</span>
      </div>
    </button>
  );
}

function SubmitScreen({ selectedSong, onPick, onConfirm }) {
  return (
    <section className="screen submit-screen poster-field">
      <header className="modal-header">
        <button type="button">Cancel</button>
        <div>
          <h2>Submit Your Repeat</h2>
          <p>Choose wisely. One song per week.</p>
        </div>
        <span></span>
      </header>
      <label className="search-box">
        <Search size={22} />
        <input aria-label="Search for songs" placeholder="Search Apple Music" />
      </label>
      <div className="results-list">
        {searchResults.map((song) => (
          <ResultRow song={song} isSelected={selectedSong.title === song.title} onPick={() => onPick(song)} key={song.title} />
        ))}
      </div>
      <section className="selected-preview">
        <div>
          <p>This becomes your card when the pack opens.</p>
          <h3>{selectedSong.title}</h3>
          <span>{selectedSong.artist} · {selectedSong.album}</span>
          <FunnyRarityTag tag={selectedSong.funnyTag} />
        </div>
        <SongTradingCard song={selectedSong} compact />
      </section>
      <SGNLButton onClick={onConfirm} icon={Send}>Submit this song</SGNLButton>
    </section>
  );
}

function ResultRow({ song, isSelected, onPick }) {
  return (
    <button className={`result-row ${isSelected ? "selected" : ""}`} onClick={onPick} type="button">
      <AlbumArt song={song} />
      <span>
        <strong>{song.title}</strong>
        <small>{song.artist}</small>
        <em>{song.album} · {song.duration}</em>
      </span>
      <i><Play size={17} fill="currentColor" /></i>
      <b>{isSelected ? <Check size={21} /> : <Plus size={21} />}</b>
    </button>
  );
}

function FriendsScreen({ group }) {
  return (
    <section className="screen friends-screen community-field">
      <AppHeader title="Friends" subtitle={`${group.name} is the whole point.`} action={<button className="round-action" type="button"><BadgePlus size={22} /></button>} />
      <FriendMusicWall />
      <SGNLButton icon={Plus}>Add Friend</SGNLButton>
      <div className="friend-preview-grid">
        {friends.map((friend) => (
          <ProfilePreviewCard friend={friend} key={friend.name} />
        ))}
      </div>
    </section>
  );
}

function FriendMusicWall() {
  return (
    <section className="friend-music-wall">
      {friends.slice(0, 4).map((friend) => (
        <div key={friend.name}>
          <FriendAvatar friend={friend} />
          <AlbumArt song={songForFriend(friend.name)} />
        </div>
      ))}
      <h2>People with taste you trust.</h2>
    </section>
  );
}

function ProfilePreviewCard({ friend }) {
  const recentSong = songForFriend(friend.name);
  return (
    <article className={`sgnl-card profile-preview ${visualClassForTag(friend.tag)}`}>
      <FriendAvatar friend={friend} />
      <div>
        <strong>{friend.name}</strong>
        <span>{friend.genre} · recently picked {recentSong.title}</span>
      </div>
      <AlbumArt song={recentSong} />
      <p>{friend.handle} · {friend.status}</p>
    </article>
  );
}

function ProfileScreen({ submittedSong, onOpenCard }) {
  return (
    <section className="screen profile-screen identity-field">
      <MusicIdentityHeader />
      <div className="social-links">
        <SocialLinkPill icon={Instagram}>Instagram</SocialLinkPill>
        <SocialLinkPill> TikTok</SocialLinkPill>
        <SocialLinkPill icon={Share2}>Share Profile</SocialLinkPill>
      </div>
      <section className="profile-stats">
        <ProfileStatCard value="42" label="Cards" />
        <ProfileStatCard value="9" label="Rare finds" />
        <ProfileStatCard value="6" label="Weeks" />
      </section>
      <section className="identity-section">
        <h3>Favorite genres.</h3>
        <div className="tag-cloud">
          {["Indie Rock", "Dream Pop", "Dance", "Alt R&B", "Folk"].map((tag) => <FilterPill key={tag}>{tag}</FilterPill>)}
        </div>
      </section>
      <section className="identity-section">
        <h3>Most-liked discoveries.</h3>
        <div className="mini-card-row">
          {[submittedSong ?? songs[0], songs[4], songs[1]].map((song) => <SongCard song={song} key={song.title} onClick={() => onOpenCard(song)} />)}
        </div>
      </section>
    </section>
  );
}

function MusicIdentityHeader() {
  return (
    <header className="music-identity-header">
      <div className="identity-cover-row">
        {[songs[0], songs[4], songs[1]].map((song) => <AlbumArt song={song} key={song.title} />)}
      </div>
      <FriendAvatar friend={friends[5]} large />
      <p>Your music taste.</p>
      <h2>George Moss</h2>
      <span>@george · weekly repeats and tiny discoveries</span>
      <div className="badge-row">
        <FunnyRarityTag tag="Aux Certified" />
        <FunnyRarityTag tag="First Listen Flex" />
      </div>
    </header>
  );
}

function CardDetailScreen({ song, isPlaying, onPlay, onClose }) {
  return (
    <section className="screen card-detail-screen card-field">
      <header className="inspect-top">
        <button onClick={onClose} type="button" aria-label="Close card"><X size={22} /></button>
        <PlaylistExportButton />
      </header>
      <SongTradingCard song={song} />
      <button className={`preview-button ${isPlaying ? "playing" : ""}`} onClick={onPlay} type="button">
        {isPlaying ? <X size={19} /> : <Play size={20} fill="currentColor" />} {isPlaying ? "Stop Preview" : "Audio Preview"}
      </button>
      <div className="detail-list">
        <InfoRow label="Genre tags" value={song.genre} />
        <InfoRow label="Related artists" value={song.related} />
        <InfoRow label="Vibe prompt" value={song.vibe} />
      </div>
      <div className="social-row">
        <button type="button"><Heart size={22} fill="currentColor" /> Like</button>
        <button type="button"><Share2 size={22} /> Share</button>
        <button type="button"><Star size={22} /> Save</button>
      </div>
      <PlaylistExportButton full />
    </section>
  );
}

function SongTradingCard({ song, compact = false }) {
  return (
    <article className={`trading-card ${visualClassForTag(song.funnyTag)} ${compact ? "compact" : ""}`}>
      <span className="collector-number">SGNL-07</span>
      <div className="trading-card-top">
        <span>SGNL</span>
        <RarityBadge rarity={song.rarity} tag={song.funnyTag} />
      </div>
      <AlbumArt song={song} />
      <h2>{song.title}</h2>
      <p>{song.artist}</p>
      <small>{song.album} · submitted by {song.submittedBy}</small>
      <em className="pack-origin">Velvet Collective · Friday Reveal</em>
      <div className="card-actions">
        <FunnyRarityTag tag={song.funnyTag} />
        <span><Heart size={15} fill="currentColor" /> {song.likes}</span>
      </div>
    </article>
  );
}

function RarityBadge({ rarity, tag }) {
  return <span className={`rarity-badge ${rarity.toLowerCase()} ${visualClassForTag(tag)}`}>{tag}</span>;
}

function FunnyRarityTag({ tag }) {
  return <span className={`funny-rarity-tag ${visualClassForTag(tag)}`}>{tag}</span>;
}

function SGNLButton({ children, icon: Icon = Sparkles, onClick }) {
  return (
    <button className="sgnl-button" onClick={onClick} type="button">
      <Icon size={20} /> {children}
    </button>
  );
}

function SGNLCard({ children, className = "" }) {
  return <section className={`sgnl-card ${className}`}>{children}</section>;
}

function AppHeader({ title, subtitle, action }) {
  return (
    <header className="app-header">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {action}
    </header>
  );
}

function PackOpeningTeaser({ onOpen }) {
  return (
    <SGNLCard className="pack-opening-teaser">
      <div>
        <PartyPopper size={26} />
        <h3>Friday pack opening</h3>
        <p>Confetti, bouncy reveal cards, friend reactions, and one-tap playlist export.</p>
      </div>
      <button onClick={onOpen} type="button">Preview Drop</button>
    </SGNLCard>
  );
}

function BattleComingSoonCard() {
  return (
    <SGNLCard className="battle-card">
      <Flame size={22} />
      <div>
        <h3>Challenges coming soon</h3>
        <p>Battle Week is parked for later, right where it belongs.</p>
      </div>
    </SGNLCard>
  );
}

function EmptyState({ title, body }) {
  return (
    <section className="empty-state">
      <Disc3 size={34} />
      <h3>{title}</h3>
      <p>{body}</p>
    </section>
  );
}

function FilterPill({ active = false, children, onClick }) {
  return <button className={`filter-pill ${active ? "active" : ""}`} onClick={onClick} type="button">{children}</button>;
}

function SegmentedControl({ value, options, onChange }) {
  return (
    <div className="segmented">
      {options.map(([key, label]) => (
        <button className={value === key ? "active" : ""} key={key} onClick={() => onChange(key)} type="button">{label}</button>
      ))}
    </div>
  );
}

function PlaylistExportButton({ full = false }) {
  return <button className={full ? "playlist-export full" : "playlist-export"} type="button"><Download size={18} /> Append to Playlist</button>;
}

function SearchButton() {
  return <button className="round-action" type="button" aria-label="Search"><Search size={22} /></button>;
}

function InfoRow({ label, value }) {
  return (
    <div className="info-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function ProfileStatCard({ value, label }) {
  return (
    <article className="profile-stat-card">
      <strong>{value}</strong>
      <span>{label}</span>
    </article>
  );
}

function SocialLinkPill({ children, icon: Icon = ListMusic }) {
  return <button className="social-link-pill" type="button"><Icon size={16} />{children}</button>;
}

function AlbumArt({ song }) {
  return (
    <div className={`album-art ${song.gradient} ${song.artworkUrl ? "real-art" : ""}`} aria-label={`${song.album} artwork`}>
      {song.artworkUrl ? <img alt={`${song.album} cover`} src={song.artworkUrl} /> : <span></span>}
    </div>
  );
}

function FriendAvatar({ friend, large = false }) {
  return <span className={`friend-avatar ${friend.color} ${large ? "large" : ""}`} aria-label={friend.name}>{friend.name.slice(0, 1)}</span>;
}

function AvatarStack({ names }) {
  return (
    <div className="avatar-stack">
      {names.map((name, index) => {
        const friend = friends.find((item) => item.name === name) ?? friends[index % friends.length];
        return <FriendAvatar friend={friend} key={`${name}-${index}`} />;
      })}
    </div>
  );
}

function ProgressBar({ value }) {
  return <span className="progress-bar"><i style={{ width: `${value}%` }}></i></span>;
}
