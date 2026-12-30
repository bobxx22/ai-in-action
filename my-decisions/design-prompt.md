# The design prompt after my questions

AI wrote this text from my five short points: see [number 3](README.md#3-questions-instead-of-ready-made-styles-28-november). It is
translated from Russian and shortened. The name of the project, its rules and folders are cut, the cuts are marked with […].

```
We continue the project […].

Task: look at the design of the site with fresh eyes and make it better.

- Go through the whole site like a normal user, on desktop and on a phone (375px): […].
- Look at the titans: solana.com, the sites of the top Solana projects and the best products in general (X, Instagram, Reddit,
  Stripe, Linear, whatever you find useful). Compare them with ours.
- Judge honestly: what looks logical and clear, and what does not? Is it clear at first sight what this product is? Where will the
  user want to click, and is what they are looking for there? What is extra, what got lost, what looks cheap or inconsistent?
- Change everything you think should be changed. Keep what works. […]
- Change only the look and the UX. Do not touch the logic, the API and the database. Everything must keep working.

Other agents are doing the same task in parallel, and I will compare the versions. So:
- Work in your own git worktree, on your own branch with a unique name.
- Do not look at other design branches and folders. Do not push, do not merge, do not touch main.
- […]
- Run your dev server on a free port. Do not touch processes that are not yours.

After every big change: typecheck, lint, test, a look in the browser, a commit to your branch. Take screenshots before and after.

You have 2.5 hours, then stop. At the end, in short: what you changed and why, where the screenshots are, how to see it live.
```
