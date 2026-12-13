---
name: taste
description: Give any agent taste by writing a person's likes and dislikes down as a taste file, building only inside it, and having a second agent score the result. Use before designing or building anything a person will see, when output looks generic, or on "taste sprint", "taste file", "make this tasteful", "dot board", "why does this look like AI".
---

# Taste

Taste is data. One person's taste is one guess. Likes and dislikes that are written down and tested beat it. An agent does not need taste of its own. It needs the owner's taste in a file, and the discipline to stay inside it.

## The five moves

### 1. Capture before making anything
Do not design first. Get these from the owner:
- Who it is for, the one job, what that person already uses and finds normal, and what else they could pick instead.
- Up to five feel words.
- The character question: if this were a character from a story, who, and why.
- Where it should sit between blending in and standing out.

### 2. Point, do not describe
Words are ambiguous. Show samples and have the owner mark each one want or never. Use the Taste compiler page (`index.html` in this repo) or lay out six to twelve samples in chat. Include known bad patterns so the red pile is real.

### 2b. Ask more than one person
One person's taste is one guess. When several people decide, each marks the board alone. Then sort every sample into three piles: where everyone agrees, where people disagree, and outliers only one person marked. Build from agreement. Take each disagreement to the owner before building. Never average it away.

### 3. Compile the taste file
Write `TASTE.md` in the project with these sections:
- Who it is for
- Feel (words and sweet spot)
- Build toward (the green pile, each as a rule)
- Never (the red pile, each as a hard stop)
- Locked rules (the owner's own words, untouched)
- Principles (each a rule that can be checked)
- Scoring rubric

Keep it short. Use named values and numeric caps, not adjectives. "Two typefaces at most" can be checked. "Modern" cannot.

### 4. Build inside it
- Read the whole file before proposing anything.
- Build only from the Build toward list and locked rules. Treat the Never list as hard stops.
- Name the defaults to avoid. Left alone, an AI falls back on the most common answer.
- Use real words, never placeholder text.
- When the file does not answer a question, show two or three samples and ask the owner to point. Never guess from words.

### 5. Score with a second agent, then fold misses back
- The builder never scores its own work. A fresh agent scores a screenshot against the rubric: 0, 1 or 2 per line, with one line of evidence each.
- Score what is on screen, not what the builder says it meant.
- Finish the main task before giving any points for looks.
- Report the two lowest lines first, each with a concrete fix.
- Every miss the owner names becomes a new line in `TASTE.md`.

## Basics every taste file keeps
A blind test showed a taste file can win on look and still miss these, so they are always included:
- Tap targets at least 44px tall, body text at least 16px.
- Show how far along the person is when there is more than one step.
- What the person entered survives a reload, with a clear way to start over.
- Anything marked done can be undone.
- Say saved, sent or done only when it is true.

## The rubric (0 to 2 each)
1. Token fidelity: every colour, size and space maps to a named value.
2. Caps kept: fonts, accents, primary actions within the file's caps.
3. Banned defaults: none of the Never list is present.
4. Reference match: the reviewer can name three traits from green samples.
5. Familiar base: standard jobs follow convention.
6. One earned surprise: exactly one distinctive move.
7. Reading order and grouping: first, second, third read match intent.
8. Choice load and depth: one primary action, nothing over two reveals deep.
9. The task works, including empty, error and loading states.
10. Honest, minimal content: every element justified, no overclaim.

Suggested bar: 16 of 20, and a 0 on lines 1, 2 or 9 fails. These numbers are untested. Check the reviewer against the owner's own scores on about ten screens before trusting it.

## Honest limits
- The rubric measures fit to the taste file. A screen built without the file will score low on the file's own colours and rules by definition, so a win in a blind test shows the file steers an agent, not that the result is better in the abstract.
- The sweet spot between familiar and new is a rule of thumb from design practice, not a proven law.
- A taste file removes guessing. It does not replace the owner looking at real screens. Keep slices small and show each one.
- Many onboarding claims in the research come from vendors. Treat their numbers as stories, not facts.

## Sources
The research behind this skill is in `research/` in this repo, and every source is linked on the compiler page.
