import { Button } from "@/components/ui/button";
import {
  Eye,
  EyeOff,
  MessageSquare,
  Shuffle,
  Trophy,
  Users,
  Vote,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";

// ─── Word Pairs ───────────────────────────────────────────────────────────────
const WORD_PAIRS: [string, string][] = [
  ["Ocean", "Lake"],
  ["Pizza", "Sandwich"],
  ["Guitar", "Violin"],
  ["Castle", "Mansion"],
  ["Tiger", "Lion"],
  ["Coffee", "Tea"],
  ["Mountain", "Hill"],
  ["Airplane", "Helicopter"],
  ["Doctor", "Nurse"],
  ["Library", "Bookstore"],
  ["Sword", "Knife"],
  ["Moon", "Sun"],
  ["Chocolate", "Candy"],
  ["King", "President"],
  ["Forest", "Jungle"],
  ["Bus", "Train"],
  ["Diamond", "Ruby"],
  ["Winter", "Autumn"],
  ["Shark", "Dolphin"],
  ["Volcano", "Mountain"],
  ["Ballet", "Dance"],
  ["Astronaut", "Pilot"],
  ["Submarine", "Boat"],
  ["Cathedral", "Church"],
  ["Leopard", "Cheetah"],
  ["Whiskey", "Wine"],
  ["Tornado", "Hurricane"],
  ["Architect", "Engineer"],
  ["Opera", "Musical"],
  ["Marathon", "Sprint"],
  ["Cactus", "Succulent"],
  ["Fireplace", "Campfire"],
  ["Mango", "Peach"],
  ["Violin", "Cello"],
  ["Cemetery", "Garden"],
  ["River", "Stream"],
  ["Hammer", "Wrench"],
  ["Diary", "Journal"],
  ["Sushi", "Sashimi"],
  ["Parrot", "Macaw"],
  ["Thunder", "Lightning"],
  ["Skyscraper", "Tower"],
  ["Yoga", "Pilates"],
  ["Perfume", "Cologne"],
  ["Coral", "Seaweed"],
  ["Compass", "Map"],
  ["Blanket", "Quilt"],
  ["Saxophone", "Trumpet"],
  ["Strawberry", "Raspberry"],
  ["Eagle", "Hawk"],
  ["Candle", "Lantern"],
  ["Pirate", "Sailor"],
  ["Soup", "Stew"],
  ["Sneakers", "Boots"],
  ["Myth", "Legend"],
  ["Telescope", "Microscope"],
  ["Puppet", "Doll"],
  ["Canyon", "Valley"],
  ["Lemon", "Lime"],
  ["Statue", "Sculpture"],
  ["Bread", "Cake"],
  ["Rose", "Tulip"],
  ["Dragon", "Dinosaur"],
  ["Chess", "Checkers"],
  ["Snowboard", "Skateboard"],
  ["Hammock", "Swing"],
  ["Jacket", "Coat"],
  ["Pond", "Pool"],
  // ── 100 new pairs ──
  ["Panther", "Jaguar"],
  ["Flute", "Clarinet"],
  ["Sofa", "Armchair"],
  ["Passport", "ID Card"],
  ["Frog", "Toad"],
  ["Architect", "Designer"],
  ["Pineapple", "Papaya"],
  ["Blizzard", "Snowstorm"],
  ["Nurse", "Paramedic"],
  ["Painting", "Drawing"],
  ["Cucumber", "Zucchini"],
  ["Beetle", "Cockroach"],
  ["Stadium", "Arena"],
  ["Pumpkin", "Squash"],
  ["Curtain", "Blind"],
  ["Crocodile", "Alligator"],
  ["Comet", "Meteor"],
  ["Sauce", "Gravy"],
  ["Hoodie", "Sweater"],
  ["Porridge", "Oatmeal"],
  ["Novel", "Novella"],
  ["Dolphin", "Porpoise"],
  ["Cave", "Tunnel"],
  ["Barn", "Shed"],
  ["Throne", "Chair"],
  ["Garlic", "Onion"],
  ["Raven", "Crow"],
  ["Boots", "Shoes"],
  ["Pond", "Puddle"],
  ["Firefly", "Moth"],
  ["Wreath", "Garland"],
  ["Clock", "Watch"],
  ["Fencing", "Wrestling"],
  ["Hammock", "Bed"],
  ["Lava", "Magma"],
  ["Bunny", "Hare"],
  ["Waterfall", "Fountain"],
  ["Apron", "Bib"],
  ["Judge", "Lawyer"],
  ["Igloo", "Cabin"],
  ["Noodle", "Pasta"],
  ["Raccoon", "Badger"],
  ["Gloves", "Mittens"],
  ["Trampoline", "Bouncy Castle"],
  ["Coin", "Medal"],
  ["Pudding", "Custard"],
  ["Stingray", "Manta Ray"],
  ["Campsite", "Resort"],
  ["Canoe", "Kayak"],
  ["Sunflower", "Daisy"],
  ["Bacon", "Ham"],
  ["Gorilla", "Chimpanzee"],
  ["Dictionary", "Encyclopedia"],
  ["Quilt", "Duvet"],
  ["Maze", "Labyrinth"],
  ["Chimney", "Smokestack"],
  ["Hummingbird", "Sparrow"],
  ["Bowling", "Billiards"],
  ["Curtsy", "Bow"],
  ["Palace", "Manor"],
  ["Iceberg", "Glacier"],
  ["Cardigan", "Blazer"],
  ["Wasp", "Hornet"],
  ["Seagull", "Pelican"],
  ["Biscuit", "Cookie"],
  ["Tuxedo", "Suit"],
  ["Drum", "Bongo"],
  ["Avalanche", "Landslide"],
  ["Attic", "Basement"],
  ["Panini", "Wrap"],
  ["Fairy", "Sprite"],
  ["Octopus", "Squid"],
  ["Sneeze", "Cough"],
  ["Porcupine", "Hedgehog"],
  ["Cello", "Bass"],
  ["Chimney", "Fireplace"],
  ["Hamster", "Gerbil"],
  ["Tricycle", "Bicycle"],
  ["Brooch", "Pin"],
  ["Sombrero", "Fedora"],
  ["Sherbet", "Sorbet"],
  ["Monsoon", "Typhoon"],
  ["Museum", "Gallery"],
  ["Lobster", "Crab"],
  ["Kayak", "Rowboat"],
  ["Flamingo", "Heron"],
  ["Astronaut", "Cosmonaut"],
  ["Waffle", "Pancake"],
  ["Velvet", "Silk"],
  ["Pebble", "Stone"],
  ["Cider", "Juice"],
  ["Tornado", "Whirlwind"],
  ["Maple", "Oak"],
  ["Crown", "Tiara"],
  ["Slipper", "Sandal"],
  ["Lullaby", "Hymn"],
  ["Referee", "Umpire"],
  ["Submarine", "Torpedo"],
  ["Walrus", "Seal"],
  ["Dagger", "Sword"],
];

const PLAYER_NAMES = ["Player 1", "Player 2", "Player 3"];
const PLAYER_COLORS = [
  "text-primary",
  "text-accent",
  "text-[oklch(0.75_0.18_200)]",
];
const PLAYER_BG = [
  "bg-primary/20 border-primary/40",
  "bg-accent/20 border-accent/40",
  "bg-[oklch(0.75_0.18_200)]/20 border-[oklch(0.75_0.18_200)]/40",
];

// ─── Types ───────────────────────────────────────────────────────────────────
type Phase = "intro" | "word_reveal" | "discussion" | "voting" | "results";

interface GameState {
  phase: Phase;
  impostorIndex: number; // 0, 1, or 2
  realWord: string;
  impostorWord: string;
  // word_reveal phase
  revealCurrentPlayer: number;
  wordVisible: boolean;
  // voting phase
  votingCurrentPlayer: number;
  votes: (number | null)[]; // votes[i] = who player i voted for
  selectedVote: number | null;
  voteVisible: boolean;
}

function createInitialState(): GameState {
  const pairIdx = Math.floor(Math.random() * WORD_PAIRS.length);
  const [realWord, impostorWord] = WORD_PAIRS[pairIdx];
  const impostorIndex = Math.floor(Math.random() * 3);
  return {
    phase: "intro",
    impostorIndex,
    realWord,
    impostorWord,
    revealCurrentPlayer: 0,
    wordVisible: false,
    votingCurrentPlayer: 0,
    votes: [null, null, null],
    selectedVote: null,
    voteVisible: false,
  };
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function PlayerBadge({
  index,
  size = "md",
}: { index: number; size?: "sm" | "md" | "lg" }) {
  const sizes = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-3 py-1",
    lg: "text-base px-4 py-1.5",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-display font-bold tracking-wide ${sizes[size]} ${PLAYER_BG[index]} ${PLAYER_COLORS[index]}`}
    >
      <span className="opacity-60">P</span>
      {index + 1}
    </span>
  );
}

function PhaseLayout({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      key="phase"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
      className="flex flex-col items-center justify-center min-h-dvh px-5 py-8 max-w-md mx-auto w-full"
    >
      {children}
    </motion.div>
  );
}

// ─── Intro Phase ─────────────────────────────────────────────────────────────
function IntroPhase({ onStart }: { onStart: () => void }) {
  return (
    <PhaseLayout>
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
        className="text-center mb-10"
      >
        <div className="relative inline-block mb-6">
          <div className="w-24 h-24 rounded-3xl bg-primary/20 border border-primary/30 flex items-center justify-center mx-auto">
            <span className="text-5xl">🕵️</span>
          </div>
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              duration: 3,
              repeatDelay: 2,
            }}
            className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent flex items-center justify-center text-accent-foreground text-sm font-bold shadow-glow"
          >
            !
          </motion.div>
        </div>

        <h1 className="font-display text-4xl font-extrabold leading-tight mb-2">
          <span className="text-gradient-coral">Jose Lovey</span>
          <br />
          <span className="text-foreground">Game</span>
        </h1>
        <p className="text-muted-foreground text-base leading-relaxed max-w-xs">
          One impostor among you. Can you sniff them out? 🔍
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="w-full space-y-4 mb-10"
      >
        {[
          "🃏 3 players, 1 sneaky impostor",
          "💬 Describe without revealing",
          "🗳️ Vote to unmask the spy",
        ].map((rule, i) => (
          <motion.div
            key={rule}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.1 }}
            className="flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3"
          >
            <span className="text-xl">{rule.slice(0, 2)}</span>
            <span className="text-sm text-muted-foreground font-medium">
              {rule.slice(3)}
            </span>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.7 }}
        className="w-full"
      >
        <Button
          data-ocid="intro.start_button"
          onClick={onStart}
          className="w-full h-14 text-lg font-display font-bold rounded-2xl btn-glow bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
        >
          <Shuffle className="mr-2 h-5 w-5" />
          Start Game
        </Button>
      </motion.div>

      <p className="mt-8 text-xs text-muted-foreground/50 text-center">
        © {new Date().getFullYear()}. Built with ❤️ using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-muted-foreground transition-colors"
        >
          caffeine.ai
        </a>
      </p>
    </PhaseLayout>
  );
}

// ─── Word Reveal Phase ───────────────────────────────────────────────────────
function WordRevealPhase({
  state,
  onReveal,
  onDone,
}: {
  state: GameState;
  onReveal: () => void;
  onDone: () => void;
}) {
  const {
    revealCurrentPlayer,
    wordVisible,
    impostorIndex,
    realWord,
    impostorWord,
  } = state;
  const isImpostor = revealCurrentPlayer === impostorIndex;
  const word = isImpostor ? impostorWord : realWord;

  return (
    <PhaseLayout>
      <div className="w-full text-center space-y-6">
        {/* Progress dots */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                i < revealCurrentPlayer
                  ? "w-8 bg-primary/40"
                  : i === revealCurrentPlayer
                    ? "w-8 bg-primary"
                    : "w-2 bg-border"
              }`}
            />
          ))}
        </div>

        <div className="space-y-2 mb-4">
          <p className="text-muted-foreground text-sm font-medium uppercase tracking-widest">
            Hand device to
          </p>
          <div className="flex items-center justify-center gap-3">
            <span className="font-display text-5xl font-black text-foreground">
              {PLAYER_NAMES[revealCurrentPlayer]}
            </span>
          </div>
          <PlayerBadge index={revealCurrentPlayer} size="lg" />
        </div>

        <p className="text-muted-foreground text-sm">
          Look at your word privately, then pass the device.
        </p>

        {/* Word card */}
        <div className="relative w-full my-6">
          <AnimatePresence mode="wait">
            {!wordVisible ? (
              <motion.button
                key="hidden"
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                data-ocid="reveal.reveal_button"
                onClick={onReveal}
                className="w-full h-40 rounded-3xl bg-card border-2 border-dashed border-border hover:border-primary/50 transition-colors flex flex-col items-center justify-center gap-3 group cursor-pointer"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                  <Eye className="h-7 w-7 text-primary" />
                </div>
                <span className="font-display font-bold text-lg text-primary">
                  Tap to Reveal Word
                </span>
                <span className="text-xs text-muted-foreground">
                  Make sure no one else is looking!
                </span>
              </motion.button>
            ) : (
              <motion.div
                key="revealed"
                initial={{ scale: 0.8, opacity: 0, rotateY: -15 }}
                animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
                className="w-full h-40 rounded-3xl bg-gradient-to-br from-primary/30 to-primary/10 border border-primary/40 flex flex-col items-center justify-center gap-2 card-glow"
              >
                <span className="text-xs font-medium uppercase tracking-widest text-primary/60">
                  Your word is
                </span>
                <span className="font-display text-5xl font-extrabold text-foreground tracking-tight">
                  {word}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {wordVisible && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              <div className="flex items-center gap-2 justify-center text-xs text-muted-foreground bg-muted/50 rounded-xl px-4 py-2">
                <EyeOff className="h-3.5 w-3.5" />
                <span>Memorize your word, then hide the screen</span>
              </div>
              <Button
                data-ocid="reveal.done_button"
                onClick={onDone}
                className="w-full h-14 text-base font-display font-bold rounded-2xl bg-secondary text-secondary-foreground border border-border hover:bg-muted transition-colors"
              >
                Done — Pass to Next Player →
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PhaseLayout>
  );
}

// ─── Discussion Phase ─────────────────────────────────────────────────────────
function DiscussionPhase({ onStartVoting }: { onStartVoting: () => void }) {
  return (
    <PhaseLayout>
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full text-center space-y-8"
      >
        <div className="space-y-3">
          <div className="w-20 h-20 rounded-3xl bg-accent/20 border border-accent/30 flex items-center justify-center mx-auto">
            <MessageSquare className="h-10 w-10 text-accent" />
          </div>
          <h2 className="font-display text-4xl font-extrabold">
            Discussion Time
          </h2>
          <p className="text-muted-foreground text-sm max-w-xs mx-auto leading-relaxed">
            Everyone describes their word — but{" "}
            <strong className="text-foreground">don't say it directly!</strong>{" "}
            The impostor will try to blend in.
          </p>
        </div>

        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <div className="px-4 py-3 border-b border-border">
            <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Speaking order
            </p>
          </div>
          {PLAYER_NAMES.map((name, i) => (
            <div
              key={name}
              className="flex items-center gap-3 px-4 py-3 border-b border-border last:border-0"
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-display font-black text-sm border ${PLAYER_BG[i]} ${PLAYER_COLORS[i]}`}
              >
                {i + 1}
              </div>
              <span className="font-medium text-sm text-foreground">
                {name}
              </span>
              <span className="ml-auto text-xs text-muted-foreground">
                speaks #{i + 1}
              </span>
            </div>
          ))}
        </div>

        <div className="bg-muted/40 rounded-2xl px-4 py-3 text-left space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">
            Rules reminder
          </p>
          {[
            "Describe your word using clues",
            "Don't say the word directly",
            "Listen carefully for the odd one out",
          ].map((rule) => (
            <p
              key={rule}
              className="text-sm text-muted-foreground flex items-start gap-2"
            >
              <span className="text-primary mt-0.5">▸</span> {rule}
            </p>
          ))}
        </div>

        <Button
          data-ocid="discussion.start_voting_button"
          onClick={onStartVoting}
          className="w-full h-14 text-base font-display font-bold rounded-2xl btn-glow bg-primary text-primary-foreground hover:opacity-90"
        >
          <Vote className="mr-2 h-5 w-5" />
          Start Voting
        </Button>
      </motion.div>
    </PhaseLayout>
  );
}

// ─── Voting Phase ─────────────────────────────────────────────────────────────
function VotingPhase({
  state,
  onSelectVote,
  onConfirmVote,
}: {
  state: GameState;
  onSelectVote: (target: number) => void;
  onConfirmVote: () => void;
}) {
  const { votingCurrentPlayer, selectedVote } = state;

  return (
    <PhaseLayout>
      <div className="w-full space-y-6">
        {/* Progress */}
        <div className="flex items-center justify-center gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                i < votingCurrentPlayer
                  ? "w-8 bg-primary/40"
                  : i === votingCurrentPlayer
                    ? "w-8 bg-primary"
                    : "w-2 bg-border"
              }`}
            />
          ))}
        </div>

        <div className="text-center space-y-2">
          <p className="text-muted-foreground text-xs uppercase tracking-widest font-medium">
            It's voting time for
          </p>
          <h2 className="font-display text-4xl font-extrabold">
            {PLAYER_NAMES[votingCurrentPlayer]}
          </h2>
          <PlayerBadge index={votingCurrentPlayer} size="lg" />
        </div>

        <p className="text-center text-sm text-muted-foreground">
          Who do you think is the impostor?
        </p>

        <div className="space-y-3">
          {PLAYER_NAMES.map((name, i) => {
            const isSelf = i === votingCurrentPlayer;
            const isSelected = selectedVote === i;
            return (
              <motion.button
                key={name}
                data-ocid={`voting.vote_button.${i + 1}`}
                whileTap={{ scale: isSelf ? 1 : 0.97 }}
                onClick={() => !isSelf && onSelectVote(i)}
                disabled={isSelf}
                className={`w-full px-4 py-4 rounded-2xl border-2 flex items-center gap-4 transition-all duration-200 ${
                  isSelf
                    ? "opacity-30 cursor-not-allowed border-border bg-card"
                    : isSelected
                      ? "border-primary bg-primary/20 card-glow"
                      : "border-border bg-card hover:border-muted-foreground/30"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-display font-black text-lg border ${
                    isSelected
                      ? `${PLAYER_BG[i]} ${PLAYER_COLORS[i]}`
                      : "bg-muted border-border text-muted-foreground"
                  }`}
                >
                  {i + 1}
                </div>
                <div className="text-left flex-1">
                  <p
                    className={`font-display font-bold text-base ${isSelected ? "text-foreground" : "text-muted-foreground"}`}
                  >
                    {name}
                  </p>
                  {isSelf && (
                    <p className="text-xs text-muted-foreground/50">
                      You can't vote for yourself
                    </p>
                  )}
                </div>
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-6 h-6 rounded-full bg-primary flex items-center justify-center"
                  >
                    <span className="text-primary-foreground text-xs font-bold">
                      ✓
                    </span>
                  </motion.div>
                )}
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence>
          {selectedVote !== null && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <Button
                data-ocid="voting.confirm_button"
                onClick={onConfirmVote}
                className="w-full h-14 text-base font-display font-bold rounded-2xl btn-glow bg-primary text-primary-foreground hover:opacity-90"
              >
                Confirm Vote →
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PhaseLayout>
  );
}

// ─── Results Phase ────────────────────────────────────────────────────────────
function ResultsPhase({
  state,
  onPlayAgain,
}: {
  state: GameState;
  onPlayAgain: () => void;
}) {
  const { impostorIndex, realWord, impostorWord, votes } = state;

  // Tally votes
  const tally = [0, 0, 0];
  for (const v of votes) {
    if (v !== null) tally[v]++;
  }

  // Majority vote check (2+ votes on impostor = group wins)
  const impostorVotes = tally[impostorIndex];
  const groupWins = impostorVotes >= 2;

  return (
    <PhaseLayout>
      <div className="w-full space-y-6">
        {/* Result banner */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            delay: 0.15,
            duration: 0.5,
            ease: [0.34, 1.56, 0.64, 1],
          }}
          className={`rounded-3xl p-6 text-center border-2 ${
            groupWins
              ? "bg-gradient-to-br from-accent/30 to-accent/10 border-accent/40"
              : "bg-gradient-to-br from-destructive/30 to-destructive/10 border-destructive/40"
          }`}
        >
          <div className="text-5xl mb-3">{groupWins ? "🎉" : "🕵️"}</div>
          <h2 className="font-display text-3xl font-extrabold mb-1">
            {groupWins ? "Group Wins!" : "Impostor Wins!"}
          </h2>
          <p className="text-sm text-muted-foreground">
            {groupWins
              ? "The impostor was unmasked!"
              : "The impostor fooled everyone!"}
          </p>
        </motion.div>

        {/* Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="bg-card border border-border rounded-2xl overflow-hidden"
        >
          <div className="px-4 py-3 border-b border-border flex items-center gap-2">
            <Trophy className="h-4 w-4 text-accent" />
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Reveal
            </span>
          </div>
          <div className="px-4 py-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                The Impostor was
              </span>
              <PlayerBadge index={impostorIndex} size="md" />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Real word</span>
              <span className="font-display font-bold text-foreground">
                {realWord}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                Impostor word
              </span>
              <span className="font-display font-bold text-primary">
                {impostorWord}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Vote tally */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-card border border-border rounded-2xl overflow-hidden"
        >
          <div className="px-4 py-3 border-b border-border flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Vote Tally
            </span>
          </div>
          {PLAYER_NAMES.map((name, i) => (
            <div
              key={name}
              className="flex items-center gap-3 px-4 py-3 border-b border-border last:border-0"
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-display font-black text-sm border ${
                  i === impostorIndex
                    ? `${PLAYER_BG[i]} ${PLAYER_COLORS[i]}`
                    : "bg-muted border-border text-muted-foreground"
                }`}
              >
                {i + 1}
              </div>
              <span className="text-sm font-medium flex-1">
                {name}
                {i === impostorIndex && (
                  <span className="ml-2 text-xs text-primary font-bold">
                    (Impostor)
                  </span>
                )}
              </span>
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  {tally[i] > 0 && (
                    <div
                      key="dot-1"
                      className="w-5 h-5 rounded-full bg-primary/60 flex items-center justify-center"
                    >
                      <span className="text-[9px] text-primary-foreground font-bold">
                        ✓
                      </span>
                    </div>
                  )}
                  {tally[i] > 1 && (
                    <div
                      key="dot-2"
                      className="w-5 h-5 rounded-full bg-primary/60 flex items-center justify-center"
                    >
                      <span className="text-[9px] text-primary-foreground font-bold">
                        ✓
                      </span>
                    </div>
                  )}
                  {tally[i] > 2 && (
                    <div
                      key="dot-3"
                      className="w-5 h-5 rounded-full bg-primary/60 flex items-center justify-center"
                    >
                      <span className="text-[9px] text-primary-foreground font-bold">
                        ✓
                      </span>
                    </div>
                  )}
                </div>
                <span
                  className={`font-display font-bold text-sm ${
                    i === impostorIndex && tally[i] >= 2
                      ? "text-primary"
                      : "text-muted-foreground"
                  }`}
                >
                  {tally[i]} vote{tally[i] !== 1 ? "s" : ""}
                </span>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Individual votes */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="bg-card border border-border rounded-2xl overflow-hidden"
        >
          <div className="px-4 py-3 border-b border-border">
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Who voted for whom
            </span>
          </div>
          {votes.map((vote, i) => (
            <div
              key={PLAYER_NAMES[i]}
              className="flex items-center gap-2 px-4 py-3 border-b border-border last:border-0 text-sm"
            >
              <PlayerBadge index={i} size="sm" />
              <span className="text-muted-foreground mx-1">voted for</span>
              {vote !== null ? (
                <PlayerBadge index={vote} size="sm" />
              ) : (
                <span className="text-muted-foreground/50">—</span>
              )}
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
        >
          <Button
            data-ocid="results.play_again_button"
            onClick={onPlayAgain}
            className="w-full h-14 text-base font-display font-bold rounded-2xl btn-glow bg-primary text-primary-foreground hover:opacity-90"
          >
            <Shuffle className="mr-2 h-5 w-5" />
            Play Again
          </Button>
        </motion.div>
      </div>
    </PhaseLayout>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [gameState, setGameState] = useState<GameState>(createInitialState);

  const startGame = useCallback(() => {
    setGameState((prev) => ({ ...prev, phase: "word_reveal" }));
  }, []);

  const handleReveal = useCallback(() => {
    setGameState((prev) => ({ ...prev, wordVisible: true }));
  }, []);

  const handleRevealDone = useCallback(() => {
    setGameState((prev) => {
      const next = prev.revealCurrentPlayer + 1;
      if (next >= 3) {
        return {
          ...prev,
          phase: "discussion",
          wordVisible: false,
          revealCurrentPlayer: 0,
        };
      }
      return { ...prev, revealCurrentPlayer: next, wordVisible: false };
    });
  }, []);

  const handleStartVoting = useCallback(() => {
    setGameState((prev) => ({ ...prev, phase: "voting" }));
  }, []);

  const handleSelectVote = useCallback((target: number) => {
    setGameState((prev) => ({ ...prev, selectedVote: target }));
  }, []);

  const handleConfirmVote = useCallback(() => {
    setGameState((prev) => {
      const newVotes = [...prev.votes];
      newVotes[prev.votingCurrentPlayer] = prev.selectedVote;
      const nextVoter = prev.votingCurrentPlayer + 1;
      if (nextVoter >= 3) {
        return {
          ...prev,
          votes: newVotes,
          phase: "results",
          selectedVote: null,
        };
      }
      return {
        ...prev,
        votes: newVotes,
        votingCurrentPlayer: nextVoter,
        selectedVote: null,
      };
    });
  }, []);

  const handlePlayAgain = useCallback(() => {
    setGameState(createInitialState());
  }, []);

  return (
    <div className="bg-background min-h-dvh bg-noise">
      {/* Decorative background orbs */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute top-[-20%] left-[-10%] w-80 h-80 rounded-full opacity-[0.07] bg-primary blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 rounded-full opacity-[0.07] bg-accent blur-3xl" />
      </div>

      <AnimatePresence mode="wait">
        {gameState.phase === "intro" && (
          <motion.div key="intro" className="relative z-10">
            <IntroPhase onStart={startGame} />
          </motion.div>
        )}
        {gameState.phase === "word_reveal" && (
          <motion.div
            key={`reveal-${gameState.revealCurrentPlayer}`}
            className="relative z-10"
          >
            <WordRevealPhase
              state={gameState}
              onReveal={handleReveal}
              onDone={handleRevealDone}
            />
          </motion.div>
        )}
        {gameState.phase === "discussion" && (
          <motion.div key="discussion" className="relative z-10">
            <DiscussionPhase onStartVoting={handleStartVoting} />
          </motion.div>
        )}
        {gameState.phase === "voting" && (
          <motion.div
            key={`voting-${gameState.votingCurrentPlayer}`}
            className="relative z-10"
          >
            <VotingPhase
              state={gameState}
              onSelectVote={handleSelectVote}
              onConfirmVote={handleConfirmVote}
            />
          </motion.div>
        )}
        {gameState.phase === "results" && (
          <motion.div key="results" className="relative z-10">
            <ResultsPhase state={gameState} onPlayAgain={handlePlayAgain} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
