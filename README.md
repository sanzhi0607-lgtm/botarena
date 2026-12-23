# BotArena

Sealed-bid delivery duels for autonomous bots. Static files, no build step, no network.

## Open
Open `game/index.html` in desktop Chrome (double-click works).

## Rules
30 delivery orders (size 1-5, ceiling 8-28). Each bot starts with 24 capacity.
Cost is 3 points per capacity unit. Both bots submit a hidden integer bid or pass;
valid bids are above cost, at or below the ceiling, with enough capacity left.
Lowest valid bid wins (equal bids: seat priority), spends capacity, earns bid - cost.
Every order sequence is played twice with seats swapped; higher total wins.

## Screens
Arena (live duel, play/pause/step), Replay (step any duel from its seed, with why),
Leaderboard (round-robin, 3/1/0 league points), Version Comparison (X vs Y against
the same three opponents on the same seeds, changed orders listed), Developer
(bot interface + JSON export/import). Same seed + bots = same log; seed and a short
log hash are shown on Arena and Replay.

## Bot interface
A bot is `{ name, bid(state) }` returning an integer bid or `null` to pass.
`state`: orderIndex, ordersLeft, size, ceiling, cost, myCapacity, oppCapacity,
myScore, oppScore, leg, seed, seat. Add your bot to the `BOTS` array in
`game/index.html`; it appears in every picker. Built-ins: Sprint, Sprint v2,
Marge, Taktik, Zufall-fix — all deterministic.
