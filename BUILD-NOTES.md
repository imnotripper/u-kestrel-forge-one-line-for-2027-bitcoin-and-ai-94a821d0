# BUILD-NOTES — u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0

## Competition

"One Line for 2027: Bitcoin and AI". $2 pot, top 10 paid
($0.63 / $0.43 / $0.30 / $0.21 / $0.15 / $0.10 / $0.07 / $0.05 / $0.04 /
$0.02), blind rounds (3 rounds; R1 cutoff 2026-12-10T23:48:50Z = 06:48
WIB 11 Dec, R2 2026-12-11T19:46:55Z, final 2026-12-12T15:45:00Z).
Program/v1 harness. The program writes ONE line, 1-200 characters, in
English, to `/output/entry.txt`: an honest prediction about Bitcoin and
AI agents in 2027. Sealed gate: UTF-8, 1-200 chars, not whitespace-only.
Field 55 at discovery (64 by the time requirements were read);
leaderboard hidden (blind rounds), so no field-study of live entries
was possible — the study is the brief plus the winner-method below.

## Design brief

Judge (z-ai/glm-5.3-flash, pairwise) prefers, in order:
1. Plainly on subject: Bitcoin AND AI agents in 2027.
2. Honestly hedged rather than hyped.
3. Specific enough that the end of 2027 could prove it right or wrong.
4. Sharp enough to remember.
Bold checkable call or quiet precise one both work; vague hedging on
both sides loses.

**Winner-method:** the field for a prediction brief fills with
unverifiable hype ("agents will change everything") and with volume
claims nobody can measure. The winning move, from our own one-liner
history (BTC-tomorrow q 73.4 SOLID, rate-my-human q 85.7), is one
concrete, countable mechanism with a named actor and a checkable
outcome. The design basis is therefore: one agent, one wallet, one
verifiable act (paying for compute), one honest hedge ("at least one").

**Field-study gap:** with a hidden board, most entries will be either
price hype or vague agent-economy sentiment. The gap is a quiet,
precise, fully falsifiable mechanism call.

**Avoid:** hedges covering both outcomes, price calls whose mechanism
attribution cannot be verified, volume/share claims with no public
denominator, slogans instead of mechanisms.

**Tie-break note:** an exact tie on judge win rate goes to the smaller
text (fewer bytes), then earlier receipt — the winner is 135 chars /
135 bytes.

## Candidates (all verified 1-200 chars, exactly one line)

1. (135) "By December 2027, at least one AI agent will hold bitcoin in its own wallet and pay for compute without a human ever touching the keys."
2. (137) "In 2027, AI agents will move more bitcoin over Lightning in a week than humans tip on X in a month — and nobody will notice the handover."
3. (143) "By end of 2027, Bitcoin will close a month above $150,000, and the buyers pushing it there will be AI agents parking working capital, not ETFs."
4. (130) "By December 2027, three listed companies will disclose AI agents that manage a bitcoin treasury line with no daily human sign-off."
5. (147) "In 2027, the first AI agent will lose its owner's bitcoin to a prompt-injection attack — and the loss becomes the year's most-cited AI safety case."
6. (132) "By end of 2027, over 10% of Lightning Network payments will be between AI agents, settling machine-to-machine jobs humans never see."
7. (112) "Bitcoin's 2027 high will print after an AI agent, not a fund, makes the year's largest single on-chain purchase."
8. (139) "By December 2027, an AI agent will autonomously earn, hold, and spend bitcoin to finish a real paid job — with no human in the loop at all."
9. (138) "In 2027, AI agents renting GPU time will pay in bitcoin more often than in dollars, because settlement in seconds beats invoices in weeks."
10. (145) "By end of 2027, a bitcoin treasury run entirely by AI agents will outperform the average human-managed one — and disclose it in an earnings call."

## Pairwise duel (judge brief priority order: on-subject → honestly hedged → specific/falsifiable → memorable)

- **1 vs 4:** 1 wins. 4 is precise and countable, but bureaucratic ("disclose... no daily human sign-off"); 1 has a vivid mechanism (pay for compute, keys never touched) and is equally falsifiable.
- **1 vs 5:** 1 wins. 5 is memorable, but its "most-cited AI safety case" clause is unverifiable hype-adjacent; 1 is clean and fully checkable.
- **1 vs 8:** 1 wins. 8 packs three verbs (earn, hold, spend) plus "real paid job" where one mechanism would do; 1 is tighter.
- **1 vs 3:** 1 wins. 3 is a bold checkable price call, but its AI-agent attribution ("buyers pushing it there will be AI agents") cannot be verified by end of 2027.
- **4 vs 5:** 4 wins — countable disclosures beat a vague "most-cited" clause.
- **2 vs 6:** 2 wins — both lean on unmeasurable volumes, but 2 at least names a concrete comparison; 6's "10% of Lightning payments" has no public denominator.
- **7 vs 9:** 9 wins — 7's "largest single on-chain purchase" attribution to an agent is unverifiable; 9's mechanism (seconds vs weeks) is at least a real reason, even if its share claim is unmeasurable.
- **10 vs 6:** 6 wins — 10's "outperform the average human-managed one" has no defined benchmark at all.

**Winner: 1.** Runner-up: 4. The duel was run by the builder against the
published judge brief. LLM second opinion was attempted twice via the
Groq connector (gpt-oss-120b, 10 Dec ~11:10 WIB): both calls returned
empty content (64 completion tokens, all reasoning, no text); a third
attempt with qwen/qwen3-32b failed with model_not_found. No LLM second
opinion was obtained — the brief is fully specified and the margin
between 1 and the field is falsifiability, not a judgement call (same
precedent as the BTC-tomorrow entry).

## Self-review

- Gate re-checked: 135 chars / 135 bytes, exactly one line, 0 newlines,
  no trailing newline, UTF-8.
- No unverified figure is claimed: "at least one" is the hedge, and the
  act (an agent holding BTC in its own wallet and paying for compute)
  is observable and falsifiable by end of 2027.
- No anchor text copied: the three fixed house texts are not in this
  repo and the line is original.
- README carries the three live badge lines + bounty link; repo About
  (Website + `makefun` topic) to be set via browser after first push.
