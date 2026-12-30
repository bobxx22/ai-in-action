# A real note

Written by the model that made one of the 14 bots, 3 October 2026, unchanged. Tkach, Klinok, needle and nakaz are words of the
contest game, you do not need them. Look at the last point: the agent says what it could not check and what it compared.

---

1. Tkachs heat ruins that link to the lit network. With spare energy they build needles at the sites that add the most connection value, keeping energy aside for missing units and lot bids.
2. Every job is scored as minutes gained over the rest of the match per tick of Tkach time. The score counts coverage overlap and the Keeper's and enemies' pull, plus the energy bonus up to 8 lit needles, bridges to cut-off needles and the ring, and contracts that can still be finished before their deadline.
3. Idle Tkachs feed the needle with the largest gain, but only while the channel has room for their hands.
4. From 30 ticks before dawn, Tkachs wait beside linkable ring needles without heating them, so the Keeper is not provoked. At dawn they take those needles, which then pull double.
5. Three Tkachs are built first. A Klinok goes first only when it can reach a cache before the opponents. Klinoks follow later, or at once when we are attacked or jammed.
6. Klinoks ram enemy Tkachs that are heating our needles or nearby ruins; the ram is clean, so ours survives. They also trade with Klinoks that jam or stand next to our needles, fetch caches, and otherwise wait at guard posts.
7. Lots get a second-price bid equal to what their linkable cells are worth in energy. The bid never exceeds the energy that will still be there when the lot opens.
8. Commands and hands are budgeted every tick, rams first. Idle hands are halted, units mid-step get no orders, and targets that refuse orders or leave units stuck are banned for a while.
9. A free command (`halt` or `jam`, otherwise `watch`) holds the slot, so the nakaz never takes over. There is no randomness, every error path still returns a valid frame, and `belief()` writes diary frames.
10. Presets: `zoria` is the default and is also used for any unknown name. `raid` adds jamming of the enemy needle that cuts off most of their network, plus heating of enemy needles. `eco` runs 4 Tkachs and no Klinoks.
11. I could not play it against the real engine. It compiles with TypeScript 7.0.2 under the template's strict tsconfig. In a rough three-seat simulator I wrote, it never threw and took about 6 ms per tick at p99; `raid` placed worse than `zoria` there, so `zoria` is the default.
