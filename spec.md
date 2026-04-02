# Jose Lovey Game

## Current State
New project. No existing frontend logic.

## Requested Changes (Diff)

### Add
- Pass-and-play impostor word game for exactly 3 players on one device
- Game phases: Word Reveal (each player privately sees their word), Discussion, Voting, Results
- Random impostor assignment each round (1 impostor, 2 real-word players)
- Large word pair list (real word + impostor word, 50+ pairs)
- Voting screen where each player votes for who they think is the impostor
- Results screen showing if the group won or the impostor won
- Play Again button to restart

### Modify
- N/A

### Remove
- N/A

## Implementation Plan
1. Create a large WORD_PAIRS array (50+ pairs) with real + impostor word
2. Game state machine with phases: setup -> word_reveal (player 1, 2, 3 in sequence) -> discussion -> voting -> results
3. Word reveal: each player sees a "Pass to Player X" screen, taps to reveal word privately, then taps "Done" to pass on
4. Voting: each player picks who they suspect (cannot vote for themselves)
5. Results: tally votes, show if impostor was caught (majority vote), reveal who the impostor was and what the words were
6. Play Again resets all state and picks a new word pair + new impostor
7. All logic is pure frontend React state -- no backend calls
