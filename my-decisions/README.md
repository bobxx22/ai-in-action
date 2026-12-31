# Where the decision was mine

This is the table "What stays with me" from the article in more detail, with more moments. The quotes are from my chats. They are in Russian, so every quote has a translation.
I fixed typos and cut what is not about the decision; the cuts are marked with […]. The times are Kyiv time.

## Five questions to copy

1. Maybe get several different versions and compare them, instead of polishing one?
2. Can it see that it repeats a mistake?
3. What is clear here, and what is not? Where will people click?
4. Did you look yourself, or just believe the checker?
5. How could a person cheat here?

## 1. Many different bots instead of one, 30 September 2026

**Me, 13:55.** «Разве есть смысл искать самый лучший архетип, если каждый из них работает на одной и той же голове? Может, я лучше создам ещё
множество голов […], и мы будем сравнивать […]?»

> Is there any point in looking for the best style if they all run on the same head? Maybe I should make many more heads […], and we
> compare them?

**AI, 13:56.** «Новые головы с нуля в оставшееся время, скорее всего, проиграют».

> New heads made from scratch in the time that is left will most likely lose.

A head is the part of the bot that decides. To be fair, AI agreed that tuning the styles had hit its limit, and it did not
mind new heads as a side experiment.

**What came of it.** On 2 October I asked for a task with no hints about the strategy. Four models wrote 14 bots, five of them
scored higher than my old one ([the numbers](../results/versions.csv)). A mix of two is the bot I submitted.

## 2. A mistake that repeats, 15 October

AI wrote in a report that five of our units in a row took the same road and were lost at the same spot. It offered no fix: "the bot for the
first evening stays as it is".

**Me, 01:14.** «Как-то видеть, если каждый раз наши [юниты] идут одной и той же дорогой и раз за разом помирают, значит, дорога не такая уж и надёжная? […]
Если наш клинок на одном и том же месте убивает вражеских [юнитов], может, ему стоит там остановиться?»

> Somehow see it: if our units take the same road every time and die again and again, then the road is not that safe? […] And if our fighter keeps killing
> rival units at one spot, maybe it should stay there?

**What came of it, the same night.** I had two ideas in one message, and the tests split them:

| Idea | Points compared with the bot without it | Decision |
|---|---|---|
| Remember the dangerous road | Five long tests, each on 240 new maps: +0.10 ± 0.05, +0.15 ± 0.05, +0.07 ± 0.06, +0.11 ± 0.05, +0.10 ± 0.04 | In the bot the same day ([commit](https://github.com/bobxx22/zorgame/commit/90cff3eae4)) |
| Wait in ambush | 0.11 and 0.12 lower in two test sets of four | Thrown out |

## 3. Questions instead of ready-made styles, 28 November

I asked for a prompt for several design agents. AI wrote four directions for them: Editorial, Terminal, Warm and Bold.

**Me, 15:24.** «[…] Напиши промпт универсальный. Типа "пересмотри дизайн", "сравни с другими", "взгляни на титанов (например, solana.com)", "что
выглядит логично, понятным", "куда кликать будет юзер"».

> […] Write a universal prompt. Like: look at the design again, compare it with others, look at the titans (solana.com, for example), what looks
> logical and clear, where will the user click.

**What came of it.** [The prompt after my questions](design-prompt.md). Two agents made two designs and did not see each other's work. I took the
feed from one, the intro and the profile from the other, and kept two parts of the old site.

## 4. "Did you look yourself?", 8 December

My app reads pictures of trades. AI tested it on public pictures and reported: checked by eye, the numbers are read correctly.

**Me, 19:31.** «А ты сам вручную просмотрел карточки? Или ты только поверил ИИ-агенту, проверятору?»

> Did you go through the pictures yourself, by hand? Or did you just believe the AI agent, the checker?

**AI, 19:32.** «Честно: частично. Писать "Проверил глазами: числа прочитаны верно" было слишком сильно».

> Honestly: partly. "Checked by eye: the numbers are read correctly" was too strong.

**What came of it.** AI checked all 99 pictures again, field by field. Two were not trades at all. In 95 of the other 97 every field it had read was
right, in two a digit was wrong.

## 5. "A person can redo the picture", 13 December

An app that ties a restaurant receipt to a crypto payment. The photo of the receipt stayed only on the phone. The server did not keep it, and
only a fingerprint of the file was written down.

**Me, 16:15.** «Надо обязательно сделать, чтобы чеки хранились на сервере (картинки), так как чел сможет переделать картинку, как захочет. […]
Определять, чек тот или не тот, мы не можем, ты прав. Но мы можем логать всё».

> We must keep the receipts on the server (the pictures), because a person can redo the picture any way they like. […] We cannot tell if it is
> the right receipt or not, you are right. But we can log everything.

**What came of it.** The app was changed that night. A record is made only for a file that the app holds, so the picture cannot be swapped
afterwards, and every step is logged.

## And one I noticed too late, the same day

AI made a list of ideas for a hackathon, and I picked this app.

**Me, 16:02, two days before the deadline.** «Не в каждом ресторане можно оплатить криптой. Обычно люди меняют крипту на деньги, а потом
расплачиваются уже реальной валютой».

> Not every restaurant takes crypto. People usually change crypto for money first, and then pay in normal currency.

It was too late to rebuild the app around that, and it won no prize.
