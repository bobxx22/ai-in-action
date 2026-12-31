# AI in Action: the files behind the article

These are the files from my article ["Stop polishing one AI answer. Make five compete"](https://drive.google.com/file/d/1hYUK--IC264n5Hne7KxmkGCV8PfjVvK5/view?usp=sharing), written for the
[AI in Action](https://superteam.fun/earn/listing/ai-in-action-share-your-workflows-strategies-and-setups) bounty of
[Superteam Ukraine](https://x.com/superteamukr). There is no magic prompt here. Take a file and change it for your own task.

| File | What it is | What to take from it |
|---|---|---|
| [`prompts/versions.txt`](prompts/versions.txt) | The prompt for several versions of one task | Fill the brackets and paste it into several new chats |
| [`prompts/judge.txt`](prompts/judge.txt) | The prompt for the judge | Put the versions under letters and paste them after it |
| [`post-tournament/`](post-tournament/README.md) | Five versions of one X post, two mixes and all the scores of the judges | How the method looks on one small text |
| [`models-and-limits.md`](models-and-limits.md) | Which model I take for what, and what is free | Checked on 30 December 2026, limits change often |
| [`my-decisions/`](my-decisions/README.md) | Five moments from my chats where I did not take AI's word: what it said, what I answered, what came of it | Five short questions for any AI |
| [`my-decisions/review-prompt.md`](my-decisions/review-prompt.md) | A review prompt in my own words | The shape: the problem, why it is so, how to solve it, and what not to do |
| [`my-decisions/design-prompt.md`](my-decisions/design-prompt.md) | A design prompt after I threw out four ready-made styles | Questions instead of ready answers |
| [`skill/new-parser/SKILL.md`](skill/new-parser/SKILL.md) | One of my 41 skills: how an agent adds a new shop to my [price tracker](https://github.com/bobxx22/pricewatch) | The shape: look before you write, what is not allowed, how to check. Put your own into `.claude/skills/` |
| [`skills.md`](skills.md) | All my 41 skills and who made them | Look for a ready one before you make your own |
| [`agent-task/task.txt`](agent-task/task.txt) | The task that agents got in October 2026. The first 12 versions of my bot started from this text and the same three files. AI wrote it, my rule was: no hints about the strategy | The shape: the goal in one line, the files, the limits, how to reply |
| [`agent-task/task-with-my-data.txt`](agent-task/task-with-my-data.txt) | One of the later tasks, 15 October. The idea is mine: a bot that can beat my own bot, to learn from it. AI wrote the text. I read it and kept it, because it retells what was in my head | Compare the two tasks. The instructions are almost the same, the second one also has data |
| [`agent-task/note-template.md`](agent-task/note-template.md) | The note I want with every version. The October tasks asked for less: how the bot works and, later, its weakest point | Add it to your task |
| [`agent-task/note-example.md`](agent-task/note-example.md) | A real note by one of the versions | See how it says what was not checked |
| [`test-queue/run-list.mjs`](test-queue/run-list.mjs) | Runs tests from a list one by one, then gives the best ones a longer test. After a restart it goes on from the same place | Run it on your own tests |
| [`test-queue/original/pc-queue.mjs`](test-queue/original/pc-queue.mjs) | The script I really used. It is tied to the contest, so it will not run without it | For reading |
| [`results/versions.csv`](results/versions.csv) | 14 versions of one bot by four models, with points and errors | The numbers behind the chart in the article |
| [`results/test-runs.csv`](results/test-runs.csv) | 40 finished test runs from 12 to 15 October 2026 | 68,250 matches, counted from the log: maps × (variants + my old best) × 3 |

The bot itself is in [zorgame](https://github.com/bobxx22/zorgame). With it I took 3rd place:
[484 people](https://ua-skills.com/tournaments) signed up, 75 passed the technical registration
([results of the season](https://ua-skills.com/publications/zoria-pidsumky-sezonu), in Ukrainian).

## Why there are two tasks

The first task gives the goal, the files and the limits. Its first draft failed: a model retold the files and asked where to start. So I asked
to say directly that it has to think out the strongest strategy. The line breaks in both files are new, the words are the same.

The second one has data that no model has by itself: how my own bot played in twelve real matches, where it lost and who beat it. The "raider"
in that text is my bot. The bots written from it did not replace mine, and their parts did not make it stronger. What helped was one idea of
mine about the same matches: see [number 2](my-decisions/README.md#2-a-mistake-that-repeats-15-october).

## Try the test queue

You need [Node.js](https://nodejs.org) 18 or newer, nothing else.

```bash
cd test-queue
node run-list.mjs example/list.txt
```

The example is a toy: eight invented versions with a hidden strength. In the short test v4 is first. In the long test on new matches v6
beats it. That is why I never stop at the first test.

It also shows a limit. The strongest version in the toy is v2, and it drops out in the first round, because 20 matches are too few. Give the
first round more matches, or take more than three versions to the second one.

For your own tests, write one line per version in a list: `name | command`. The command has to print `score: <number>`.

## Several versions of one hard part

1. Write the goal in one line: how will you tell which version is better?
2. Give the same task and the same files to separate agents. Every agent gets its own folder and does not look into the others.
3. Ask for a note at the end.
4. Put all versions into the list and run it.
5. Look at the best ones yourself. Take one, or mix two and test the mix.

License: [MIT](LICENSE).
