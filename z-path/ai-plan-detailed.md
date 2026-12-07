# AI Engineering Career Roadmap

Oct 22, 2026 · @Moussa

## Where you are and where this leads

In 6 months you can build, test and demo an AI assistant inside a real CRM, end to end; in 12 months that makes you the person who ships AI features, not just UI.

**Starting point.** Mid-level frontend developer with years of React and Tailwind, working on a CRM with a Django REST Framework backend. Python and DRF are newer: you have reviewed a lot of AI-generated code but written little of it by hand.

**Why this direction.** AI engineering in 2026 is mostly software engineering around LLMs: APIs, tools, data, streaming, testing and deployment. Your existing skills cover half of that already, and the frontend half (streaming chat, showing tool calls, approval steps) is what many backend-focused AI engineers do badly.

**Target profile at 12 months:**

- Comfortable writing DRF and Python by hand, not only reviewing it
- Can build an agent loop, an MCP server and a retrieval pipeline without a framework
- Can prove an AI feature works with evals, and explain its cost and failure modes
- Has one public, working project and a write-up with real numbers

## How the roadmap works

One project, six phases, one checkpoint per phase: you build a "CRM assistant" that grows a little each month instead of starting new tutorials.

&#91;embedded content: roadmap · 6 phases, 6 checkpoints\]

Each phase adds one capability to the same assistant and ends in a checkpoint you can demo; you only move on once it works.

**The project.** An AI assistant inside your CRM that can answer questions about contacts and deals, search notes, draft replies, and take actions only after a user approves them. Every phase adds one capability to it.

**Checkpoints.** Each phase ends with something you can demo in under 2 minutes. If a hard or sick week stops you, the project waits at its last working checkpoint instead of half-finished.

**Weekly rhythm (assumed: short sessions before work):**

| Day | Focus | Example |
| --- | --- | --- |
| Python days (2) | Agent backend in Django/Python | Tool loop, MCP server, embeddings job |
| JS days (2) | Assistant UI in React | Streaming chat, tool-call display, approval dialog |
| Repeat | Same rotation |  |
| Weekend (optional) | Catch up, or one longer session to finish a checkpoint | Write a short note on what you learned |

**Rules that carry over from your fundamentals plan:**

- Write learning code by hand; use AI tools to explain and review, not to generate
- Dockerize everything from day one
- Keep the HTTP server → WebSockets → reverse proxy track going in parallel; it feeds streaming and deployment here
- Mark each checkpoint done before starting the next phase

## Phase 0–1: Foundations and LLM APIs by hand

Week 1 sets up the project; month 1 teaches you how LLM apps actually work, with no framework hiding the mechanics.

### Phase 0: Set up (week 1)

**Goal:** a running skeleton so every later session starts with code, not setup.

- [ ] Create a `crm-assistant` repo: DRF backend, React frontend, Postgres, all in Docker Compose
- [ ] Get an API key from one model provider and stick with it until Phase 5
- [ ] Write your rules in the README (hand-written code, checkpoints, rotation)

**Checkpoint:** `docker compose up` shows an empty React chat page talking to a DRF health endpoint.

### Phase 1: LLM APIs by hand (month 1)

**Goal:** understand requests, structured output, streaming and tool calling well enough to write an agent loop yourself.

**Skills:** LLM API basics (messages, tokens, cost), structured outputs with Pydantic, Server-Sent Events, tool calling, error handling.

- [ ] Send a request from Python with the official SDK; log tokens and cost per call
- [ ] Extract `{name, company, next_step}` from a messy meeting note, validated with Pydantic
- [ ] Stream a reply from a Django endpoint (SSE) and render it token by token in React, with a stop button
- [ ] Add one tool, `get_contact`, and write the tool-calling loop yourself (about 50 lines)
- [ ] Handle tool errors, timeouts and a max-steps limit, and show failures clearly in the UI

**Resources:** your provider's official API docs (messages, streaming, tool use); the Pydantic docs on models and validation.

**Checkpoint:** a streaming chat in your UI that looks up a real contact through your own loop.

**Bonus:** this phase is also your Python and DRF practice, since every piece is a view, a serializer or a model you write yourself.

## Phase 2–3: MCP and retrieval

Months 2–3 connect your assistant to real systems: first through MCP, the current standard for agent tools, then by letting it search your CRM's notes and emails.

### Phase 2: MCP (month 2)

**Goal:** expose your CRM to any AI client through an MCP server, safely.

**Skills:** MCP tools, resources and prompts; tool schema design; human-in-the-loop approval.

- [ ] Take Anthropic's free *Introduction to MCP* course
- [ ] Build an MCP server with `search_contacts`, `get_deal` and `add_note`, reusing your DRF models
- [ ] Test every tool's schema and error messages in the MCP Inspector
- [ ] Connect it to Claude Desktop or Claude Code and watch an outside agent use your app
- [ ] Add an approval dialog in your React UI before any write tool runs

**Checkpoint:** an outside AI client can search your CRM, and adds a note only after you approve it.

### Phase 3: Retrieval over CRM data (month 3)

**Goal:** the assistant answers from notes and emails and shows where each answer came from.

**Skills:** embeddings, chunking, vector search with pgvector, hybrid search, background jobs with Celery.

- [ ] Enable pgvector in Postgres and store embeddings for notes (no separate vector database needed)
- [ ] Run chunking and embedding as a Celery job, re-run whenever a note changes
- [ ] Add a `search_notes` tool and show cited sources under each answer
- [ ] Compare keyword, vector and hybrid search on 10 real questions; write down which wins

**Checkpoint:** "What did we promise this client last month?" returns the right notes, with sources.

**Link to your fundamentals:** this is where Celery and Redis from your backend plan become real work, not exercises.

## Phase 4–5: Evals, frameworks and coding agents

Months 4–6 turn a working demo into something you can prove works, then let you judge frameworks and coding agents from experience instead of hype.

### Phase 4: Evals and observability (month 4)

**Goal:** one command tells you whether a change made the assistant better or worse.

**Why it matters most:** many teams log their agents but far fewer test them with real evals, so this is the rarest and most hireable skill on the list.

- [ ] Write 20–30 test questions with expected behavior: right tool called, right facts, refuses when it should
- [ ] Write a script that runs them and returns a score; save each run with its date and settings
- [ ] Log every agent run: prompt, tool calls, tokens, latency and cost (a Postgres table is enough)
- [ ] Change one thing at a time (prompt, model, chunk size) and watch the score move
- [ ] Write up one real failure your evals caught

**Checkpoint:** one command reruns the suite and fails if the score drops below your threshold.

### Phase 5: Frameworks, workflows and coding agents (months 5–6)

**Goal:** use frameworks and coding agents with judgment, because you know what they do underneath.

- [ ] Rebuild your Phase 1 loop in one framework (PydanticAI or LangGraph) and note what it saved and what it hid
- [ ] Build a two-step workflow: classify an incoming email, then draft a reply that waits for approval
- [ ] Set up a coding agent on your CRM repo with a project instructions file and your MCP server
- [ ] Practice plan → build → verify with the coding agent on one real CRM ticket
- [ ] Run your eval suite against the framework version and compare

**Checkpoint:** the same assistant, rebuilt on a framework, passing the same evals, plus one working workflow.

## Career track

The learning only pays off if people can see it, so run a small career thread alongside the phases: at work, in public, and in your next role.

| When | At your job | In public | Proof you can point to |
| --- | --- | --- | --- |
| Months 1–2 | Notice where your CRM's users waste time (searching notes, writing follow-ups) | Push the repo publicly from day one | Streaming chat with a working tool loop |
| Months 3–4 | Propose one small AI feature for the real CRM, with an approval step | Short post per checkpoint: what you built and what broke | MCP server + retrieval with sources |
| Months 5–6 | Ship it behind a flag, or demo it to your team | Full write-up: architecture, eval scores, failures caught | Eval suite with numbers |
| Months 7–12 | Own AI features in the product; help teammates use coding agents well | One talk or long post; small open-source contributions to tools you used | A shipped feature and its results |

**Roles this opens:**

- **Product engineer with AI focus** – your most natural next step: frontend strength plus AI features end to end
- **AI engineer / agent engineer** – more backend-heavy; Phases 2–4 are the core of these interviews
- **Senior frontend with AI UX ownership** – streaming, tool-call display and approval flows are a specialty few people have

**How to talk about it:** describe a failure your evals caught and how you fixed it. That beats listing frameworks in every interview.

## What to skip, and how to keep going

Skip anything that doesn't move the CRM assistant forward, and plan for slow weeks instead of hoping they won't happen.

**Skip for now:**

- Training or fine-tuning models, and the deep ML math behind them
- Trying every new framework or agent tool that trends that week
- "Prompt tricks" courses; context design and evals are what make things reliable
- Certificates before you have a working project

**When it gets hard or boring:**

- Shrink the task, don't skip the session: 20 minutes on one function still counts
- If a phase drags past 6 weeks, cut its remaining tasks to the checkpoint only and move on
- After a sick or burnt-out stretch, restart with the easiest unticked task, not where you stopped
- Use the JS days as a break: UI work on the same project feels different from backend work
- Show someone each checkpoint; a 2-minute demo to a friend or colleague is a strong motivator

**Review every month:** what got done, what blocked you, and whether the next phase still fits your job and interests.
