# Which model I take, and what is free

From my article "Stop polishing one AI answer. Make five compete". Checked on 30 December 2026: limits change often.

## Which model I take

Why ask the smartest model what day it is today? The harder the task, the stronger the model:

- **Claude:** Haiku 5.5 for a quick simple answer, Sonnet 5.6 for usual questions, [Opus 5.6](https://www.anthropic.com/claude/opus) only for hard tasks.
- **GPT:** GPT-6.1 Terra is enough for usual tasks, GPT-6.2 Sol for hard ones, [GPT-6.3 Astra](https://chatgpt.com) only for the hardest: it [costs eight times as much](https://developers.openai.com/api/docs/models) as Terra.
- **Gemini:** Helium for a simple question, [Neon](https://gemini.google.com) for a hard one.

And set the [effort](https://platform.claude.com/docs/en/build-with-claude/effort) by hand every time. It is how hard the model thinks: the higher the level, the more thought-out the result.

The strongest models have their own jobs too: code for Opus, design for Astra, creative tasks for Neon. When safeguards get in the way of a legal task, I use [DeepSeek](https://www.deepseek.com) or an uncensored version of an open model like [Qwen](https://huggingface.co/Qwen/Qwen4-35B-A3B): the 35B one can even run on [your own PC](https://unsloth.ai/docs/models/qwen4).

## What is free

Limits are approximate: services count how much the model works, so one long file can cost like ten short questions (a few lines in a new chat). Sources: my own use, official pages, tests by others ([Claude](https://nexodatech.com/claude-free-tier-limits-2026/), [Claude again](https://www.heyuan110.com/posts/ai/2026-07-08-claude-free-tier-limits/), [DeepSeek](https://www.sohu.com/a/1102274391_122066679)).

| Free | About how much |
|---|---|
| [Claude](https://claude.com/pricing) | Sonnet 5.6: 20 to 40 short questions every 5 hours, or 5 to 10 with long files |
| [ChatGPT](https://chatgpt.com/pricing/) | GPT-6 Luna, much weaker than Sonnet 5.6: "unlimited" text, [3 files a day](https://help.openai.com/en/articles/8555545-file-uploads-faq) |
| [Gemini](https://support.google.com/gemini/answer/16275805) | Helium or a lighter one: 20 to 30 short questions every 5 hours, or a few with long files |
| [DeepSeek](https://chat.deepseek.com) | V4.1 Flash 1214: 27 to 40 messages [a day](https://www.yicaiglobal.com/news/deepseek-sets-new-limits-for-free-users-due-to-insufficient-computing-power), up to 40,000 characters in one |
| [OpenCode](https://opencode.ai/docs/console/models/), for code | DeepSeek V4.1 Flash 1214 and others: 20 to 30 small tasks [a day](https://opencode.ai/console/go) |

Claude and Gemini have a weekly limit too. "Unlimited" has a note from OpenAI: "subject to abuse guardrails", and the free model there is far below the one in Claude: [24 points against 59](https://openrouter.ai/compare/anthropic/claude-sonnet-5.6/openai/gpt-6-luna) in the Intelligence Index.

If you need a harness, a program where an agent works with your files, take OpenCode. Of its free models I pick DeepSeek: for me it is the best by benchmarks and [price](https://api-docs.deepseek.com/quick_start/pricing), and its provider does not train on your data. But the free limit is very small. For more, type /connect there and paste a free API key (a password that lets a program use the model) from another provider:

- [OpenRouter](https://openrouter.ai/docs/api_reference/limits): 50 requests a day, or 1,000 after you buy $10 of credit once.
- [Google AI Studio](https://aistudio.google.com/docs/rate-limits): 20 requests a day to Gemini Helium, 500 to Gemini 3.5 Flash Lite.
- Also [NVIDIA NIM](https://docs.api.nvidia.com/nim/docs/product) (for prototypes), [Cloudflare Workers AI](https://developers.cloudflare.com/workers-ai/platform/pricing/), [Token Harbor](https://tokenharbor.ai/docs/api/allowance) and [Cerebras](https://inference-docs.cerebras.ai/support/rate-limits) ($5 once, with a card). [Groq](https://console.groq.com/docs/rate-limits) and [OrcaRouter](https://docs.orcarouter.ai/routing/free-models) are only for short questions.

They can see what you send, and some may train on it: no passwords, no private code.

## A plan or the API

By [Adam Holter’s count](https://flaviocopes.com/claude-20-plan-value/), $20 a month buys up to $1,180 of usage on Claude Pro, $520 on Google AI Pro and $460 on ChatGPT Plus (an early estimate).
