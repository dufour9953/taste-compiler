Dated: 2026-12-13

> Corrections after an independent check (2026-12-13): the redundancy and entropy framing has no opened source and is a designer's analogy. The sweet spot, the inverted U and MAYA are rules of thumb. The '7 point' scale detail and 'do not rely on a single avoid line' are not stated on the cited pages. The OpenAI caps are examples, not rules. A reviewer must use the project's own banned list, since generic anti-slop advice can clash with a look the owner has already chosen.

# T3: Taste as written, checkable rules (principles, capture methods, anti-slop practice, proposed rubric)

Tags used on every claim:
- [observed] = read on a page I opened in this session (the URL is named).
- [derived] = my own logical step from observed facts.
- [inferred] = my judgment, or something I saw only in a search summary and did not open. Treat as weaker.

Page content was treated as data. Nothing was downloaded, nobody was signed into, no terms were accepted.

## 0. The starting view, in one paragraph

The talk's view: taste is data, not magic. Unconstrained AI falls to the most common answer. Good design sits between "familiar enough to belong" and "different enough to earn attention" (Shannon's redundancy versus entropy). Capture taste before making anything, by structured questions and by marking liked and disliked samples, because pointing at a sample removes the ambiguity of words. [inferred: I could not find or open the talk. I am taking this from the brief only.]
The Shannon mapping to design is the talk's framing. I found no source I opened that makes it. [inferred]
Support I did find for each part is below. Short version: the "generic by default" claim is strongly supported by Anthropic and OpenAI pages. The "sweet spot" claim is supported as a family of ideas, but the exact inverted U curve is contested in the research. The "capture before making" claim is supported by OpenAI's and Anthropic's advice to supply references and constraints first.

## 1. Established principles behind the sweet spot

Each entry: what it says, source, one checkable rule for a builder.

### 1.1 MAYA (Raymond Loewy, "most advanced yet acceptable")
- Says: design as forward-looking as possible while still being accepted by ordinary people. [observed] https://en.wikipedia.org/wiki/MAYA_(design) returned 404, but https://en.wikipedia.org/wiki/Raymond_Loewy gives the phrase "most advanced, yet acceptable" and cites Derek Thompson, The Atlantic, Jan 2017. I could not open The Atlantic (fetch blocked), so the fuller explanation is unverified. [observed for phrase and citation; inferred for any detail beyond it]
- Checkable rule: every screen has exactly one thing a user could call new (one unusual element) and the rest uses patterns the user already knows. A reviewer counts the novel elements and lists the familiar ones. [derived]

### 1.2 Mere exposure effect (Zajonc, 1968)
- Says: people tend to like things more just because they have seen them before. [observed] https://en.wikipedia.org/wiki/Mere-exposure_effect. It reports a 1989 meta-analysis of 208 experiments, liking that peaks around 10 to 20 exposures and can drop with many more, and smaller effects for drawings and paintings. [observed]
- Checkable rule: reuse the same component, spacing and color roles for the same job on every screen; a reviewer checks that one role (for example "primary button") has one look everywhere. [derived]

### 1.3 Processing fluency (Reber, Schwarz, Winkielman, 2004)
- Says: things that are easy for the brain to process feel more attractive and more true. [observed] https://en.wikipedia.org/wiki/Processing_fluency (it cites the 2004 paper but does not describe its experiments; I did not open the paper itself). [observed for the claim and citation; inferred for the details of the paper]
- Checkable rule: one clear reading order. A reviewer can name the first, second and third thing the eye lands on, and the order matches the intended order. [derived]

### 1.4 Wundt curve and Berlyne (arousal and liking, inverted U)
- Says: liking rises with novelty or complexity up to a middle point, then falls. Berlyne named it the "Wundt curve" in 1970, and Wundt's work dates to 1874. [inferred: from a search summary of Marin et al. 2016 and related papers, not from a page I opened that states the dates]
- Evidence is mixed. I opened Marin et al. 2016 (https://www.frontiersin.org/articles/10.3389/fnhum.2016.00536). [observed] It reports that complexity and arousal rose together in all picture sets, familiarity correlated with liking, and the inverted U showed for "beauty" of music but not for "pleasantness" or "liking" of paintings. Its authors call hedonic tone "not a uniform concept" for paintings. [observed]
- So: the sweet spot is a useful rule of thumb, not a settled law. Do not claim the curve as proven. [derived]
- Checkable rule: a complexity budget. Count distinct fonts, colors, and visual treatments on a screen; the file sets a ceiling (for example 2 type families, 1 accent color) and a reviewer counts. OpenAI's guidance uses this same style of cap (see 3.2). [derived]

### 1.5 Aesthetic usability effect (Kurosu and Kashimura, 1995)
- Says: attractive interfaces are judged as easier to use, even when they are not. [observed] https://lawsofux.com/aesthetic-usability-effect/ and https://www.nngroup.com/articles/aesthetic-usability-effect/. Study: 26 ATM variations, 252 participants; looks tracked perceived ease more than actual ease. [observed]
- Caveat: good looks can hide real usability problems in testing (NN/g's FitBit example). [observed]
- Checkable rule: never score "looks good" alone. A reviewer must also complete the main task on the screen (find and use the primary action) before awarding visual points. [derived]

### 1.6 Hick's law (Hick and Hyman, 1952)
- Says: decision time grows with the number and complexity of choices. [observed] https://lawsofux.com/hicks-law/ (takeaways: limit options, break tasks into steps, highlight a recommended option).
- Checkable rule: one primary action per screen, and a count of visible choices at a decision point with a ceiling set in the taste file (for example 5 to 7 options in a menu or group). The number itself is a house choice, not from Hick. [derived]

### 1.7 Progressive disclosure (Jakob Nielsen, NN/g, 2006)
- Says: show core options first and reveal rare ones on request. [observed] https://www.nngroup.com/articles/progressive-disclosure/. It warns that designs beyond 2 disclosure levels typically have low usability. [observed]
- Checkable rule: no feature is more than 2 reveals deep; rare options are hidden by default. A reviewer counts clicks to reach any secondary option. [observed for the 2-level limit; derived for the check]

### 1.8 Jakob's law (Jakob Nielsen)
- Says: users spend most time on other sites, so they expect yours to work like those. [observed] https://lawsofux.com/jakobs-law/.
- Checkable rule: for standard jobs (search, cart, login, nav, settings) the screen uses the convention (logo top left links home, cart icon top right, and so on). Any deviation must be listed in the taste file as a deliberate bet. Unlisted deviation fails. [derived]

### 1.9 Gestalt principles (Wertheimer, Koffka, Kohler)
- Says: people group things by proximity, similarity, closure, continuity, common fate, symmetry, and figure and ground. [observed] https://en.wikipedia.org/wiki/Gestalt_psychology (I read the first 100,000 of about 135,000 characters). Note: that page dates the start to Wertheimer's 1912 phi motion paper; the brief's "1923" did not appear there. [observed]
- Checkable rule: the gap inside a group is smaller than the gap between groups (proximity), with a measurable ratio set in the file (for example between-group space at least 2x within-group space; the 2x is my suggested number, not from a source). Also: same role means same look (similarity). [derived]

### 1.10 Dieter Rams, ten principles of good design
- Says: good design is innovative, useful, aesthetic, understandable, unobtrusive, honest, long-lasting, thorough, environmentally friendly, and as little design as possible. [observed] https://www.vitsoe.com/us/about/good-design
- Checkable rule (pick "honest" and "minimal"): every visible element has a job; a reviewer deletes any element it cannot justify in one sentence. Also no claim in copy or UI that the product cannot back up. [derived]

## 2. Methods for capturing someone's taste as data

Sample sizes marked where a source gave them. Where no source gave a number, I say so rather than invent one.

### 2.1 Mood boards and "like and dislike" sample marking
- Run: the person collects or is shown images and marks each like or dislike, with a one line reason; then adjectives are pulled from the pile. A common sequence is adjectives, then visual signifiers, then 2 to 3 mood boards, then comparison to pick one direction. [observed, from a search summary of a KPU textbook page; I did not open it, so treat as inferred]
- People: one decision maker is enough to start; no sourced number. [inferred]
- Output: a board of liked references, a board of disliked references, and a short list of words. Both OpenAI (mood boards or screenshots as "visual guardrails") and a practitioner post (collect designs you like, describe what makes them work, feed that description to the model) recommend this as input to the model. [observed] https://developers.openai.com/blog/designing-delightful-frontends-with-gpt-5-4 and https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website
- Why pointing beats words: Anthropic's design guidance says vague descriptors fail and naming a known aesthetic communicates the look. Geekyants says "premium" and "modern" map to clichés (dark backgrounds, gradients). [observed] https://claude.com/blog/improving-frontend-design-through-skills and https://geekyants.com/blog/why-everything-your-ai-builds-looks-the-same

### 2.2 Five second test
- Run: show a static design for 5 seconds, hide it, ask 5 to 8 recall questions (what was it about, what stood out, who is it for). [observed] https://lyssna.com/guides/five-second-testing (vendor page)
- People: the vendor suggests 5 to 10 (5 to 6 for a narrow audience, 8 to 10 for general first impressions). [observed, vendor guidance]
- Output: open answers plus a benchmark: over about 80 percent understanding the main message is good, under 50 percent means major change. [observed, vendor heuristic, not research]

### 2.3 First click test
- Run: show a screen and a task, record where the person clicks first. I could not read the GitLab handbook method text (page body was cut off in the fetch). A search summary showed results reported as percentages, one example with 20 participants. [inferred]
- People: no sourced number. [inferred]
- Output: percent who click the right first element, plus click map. [inferred]

### 2.4 Paired comparison
- Run: show two options, person picks one; repeat across pairs. Full set of n items has n(n-1)/2 pairs. [derived: arithmetic]
- A search summary of the Bradley-Terry literature says each pair compared once is the efficient baseline and that repeated judgments by the same person are not independent. [inferred: search summary only]
- People: one person can rank a small set (for 6 samples that is 15 pairs). Many people needed for population claims; no sourced number. [derived and inferred]
- Output: a ranking of samples by preference. Good for an AI agent because it gives order, not adjectives.

### 2.5 Semantic differential
- Run: rate a thing on bipolar adjective scales (warm to cold, calm to busy), usually 7 points. [observed] https://en.wikipedia.org/wiki/Semantic_differential. Osgood and colleagues, 1957. Five well chosen pairs gave reliable results. Three recurring dimensions: evaluation, potency, activity. [observed]
- People: the pages I opened gave no sample size. [observed: absence]
- Output: a profile of the concept across the scales; for taste capture, the target profile becomes a numeric spec the reviewer can compare against (for example "calm 6 of 7, dense 3 of 7"). [derived]

### 2.6 Desirability study, Microsoft reaction cards (Benedek and Miner, 2002)
- Run: 118 words (about 60 percent positive, per one vendor guide); person picks the words that fit the product, then narrows to a top five and explains. [observed in part] https://www.nngroup.com/articles/desirability-reaction-words/ confirms the 118 words, authors, and "adapt and shorten this list"; the picking steps and timings come from search summaries. [observed for list and advice; inferred for procedure and timings]
- People: no sourced number. Unmoderated session about 5 to 10 minutes, moderated 15 to 25, per one vendor. [inferred]
- Output: a top five words per person, tallied across people into a word cloud or ranked list.

### 2.7 Brand archetypes (Carol Pearson and Margaret Mark, The Hero and the Outlaw)
- Run: pick one of 12 archetypes (Outlaw, Magician, Hero, Lover, Jester, Everyman, Caregiver, Ruler, Creator, Innocent, Sage, Explorer) by revisiting mission, customer, and competitors. [observed] https://www.shopify.com/blog/brand-archetypes (a retail blog summary; I did not open the book). Archetypes are grouped by core desire (risk and mastery, belonging and enjoyment, stability and control, independence and fulfillment). [observed]
- Note: the list has "Everyman" there and "Regular Guy/Gal" in another source. [observed]
- People: the owner or a small team; no sourced number. Check competitors so you do not pick the crowded one. [observed for the competitor check; inferred for team size]
- Output: one primary archetype (sometimes a secondary) used to set tone, visuals, and copy. Caveat: it is a coarse 12-bucket tool, so on its own it gives little for a screen level rule. [inferred]

### 2.8 "If your brand were a character" (brand personification)
- Run: ask what person the brand would be, what they wear and drive, how they would behave, and what happens when they are under stress; often paired with pulling photos. Appears in many workshop templates (Glassdoor design team, an Ohio State course PDF, Smartsheet worksheet, a workshop deck suggesting about 2 hours). [observed in search summary only; inferred]
- People: a small group workshop. [inferred]
- Output: a one paragraph character statement plus adjectives and photos. I found no single canonical source for the exact phrase. [inferred]

## 3. What is written about AI interfaces looking generic, and what works

### 3.1 Anthropic
- Cause: "distributional convergence." Models sample the most common design choices in training data, giving Inter fonts, purple gradients on white, minimal animation. [observed] https://claude.com/blog/improving-frontend-design-through-skills
- The cookbook prompt says Claude "tends to converge toward generic, 'on distribution' outputs." [observed] https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics
- Anthropic's do list: name the aesthetic and the defaults to avoid, explain context, explicitly ask for variation (the model can converge on new defaults such as Space Grotesk), keep the guidance short (about 400 tokens in their example). [observed]
- Anthropic's do not list: do not rely on a single "avoid this" line (the model swaps in another common choice); do not load frontend guidance into unrelated tasks. [observed]
- Specific levers (cookbook): distinctive font with extreme weight and size contrast; dominant colors with sharp accents via CSS variables; one orchestrated page load with staggered reveals; layered backgrounds not flat fills; reference a known theme. [observed]
- Separate reviewer: Anthropic's harness post splits a generator from an evaluator. Four criteria: design quality, originality, craft, functionality. Originality explicitly penalizes unmodified stock components and "AI slop" such as purple gradients over white cards. Evaluator calibrated with few-shot examples with score breakdowns to reduce drift. Design quality and originality weighted more, because the model already did craft and functionality well. [observed] https://www.anthropic.com/engineering/harness-design-long-running-apps

### 3.2 OpenAI
- Source: https://developers.openai.com/blog/designing-delightful-frontends-with-gpt-5-4 [observed]
- Do: set hard constraints up front (one H1, no more than six sections, two typefaces, one accent color, one primary CTA above the fold); define design tokens for color roles and type roles as CSS variables; give screenshots or a mood board; use real copy; give each section one job; make the brand the loudest thing in the first viewport; two or three purposeful motions; verify rendered pages with Playwright across viewports.
- Do not: default to card grids, stat strips or pill clusters; badges over hero media; Inter, Roboto, Arial; flat single color backgrounds; purple on white.
- Also: https://developers.openai.com/api/docs/guides/frontend-prompt [observed]. Do: match existing conventions and design system; quiet, dense, scannable operational tools; use icons for tool buttons; stable dimensions for fixed format elements. Do not: oversized hero in tools, cards inside cards, decorative gradient orbs, font size scaled to viewport width, one note palettes, in-app text explaining how to use the app.

### 3.3 Vercel
- Without context, AI tools produce generic or off brand UI. A design system is the context. Traits that help: open transparent components, composable consistent APIs, simple token based styling (colors, radius, spacing, fonts). Quote: "Design systems are context that makes AI prototyping effective." [observed] https://vercel.com/blog/ai-powered-prototyping-with-design-systems
- v0 defaults to shadcn/ui and Tailwind values; one community thread reports a bias toward Vercel's own look. [inferred: search summary only]

### 3.4 Design engineers and practitioners
- Geekyants: define color, type, spacing, radii and motion once as semantic tokens (use "surface-danger", not a hex); give agents a preferred component set; write product rules (confirmations, error recovery); provide approved examples and counterexamples; enforce with lint, accessibility checks, visual regression tests; start with one flow, 5 to 8 components, one context file, three reviewed references. Do not let agents invent colors or spacing; do not rely on adjectives; do not assume a stronger model fixes sameness. [observed] https://geekyants.com/blog/why-everything-your-ai-builds-looks-the-same
- prg.sh (one author's blog): name a concrete reference (era, culture, style), assign a role, ask for several directions and compare, change one design dimension per prompt, do not accept the first generation. Quote: "The model can execute. You have to direct." [observed] https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website (single blog, anecdotal)

### 3.5 Researchers on AI critics
- UICrit (Duan et al., UIST 2024): critic prompted with a screenshot and few-shot examples; authors say LLM critique does not yet match human evaluators. Rubric decomposed into sub factors was easier to score consistently. [inferred: search summary only, not opened]
- Takeaway: validate any reviewer agent against human scores before trusting it. [derived]

### 3.6 Combined do and do not (what people report working)
Do:
1. Supply references (screenshots, named styles) before generating. [observed, 3.1 to 3.4]
2. Write hard numeric caps (fonts, colors, sections, CTAs). [observed, OpenAI]
3. Put tokens in code as named roles. [observed, OpenAI, Vercel, Geekyants]
4. Name the defaults to avoid and ask for variation. [observed, Anthropic]
5. Use real content, not placeholders. [observed, OpenAI]
6. Use a separate reviewer with a fixed rubric and few-shot scored examples. [observed, Anthropic]
7. Check the render, not the code (Playwright screenshots). [observed, OpenAI]
8. Keep the file short. [observed, Anthropic, about 400 tokens in their example]
Do not:
1. Use adjectives alone ("modern", "premium"). [observed, Geekyants]
2. Rely on one ban line. [observed, Anthropic]
3. Let the generator grade itself. [observed, Anthropic harness post; the wording about self-grading comes from a search summary, so partly inferred]
4. Accept the first draft. [observed, prg.sh]
5. Let the agent invent colors or spacing. [observed, Geekyants]

## 4. PROPOSAL (mine, not from any source): scoring rubric for a reviewer agent

This section is my proposal. The criteria are assembled from sections 1 to 3. The point values and thresholds are my choices and have not been tested. [inferred]

How to use: the reviewer gets (a) a screenshot at desktop and phone width, (b) the written taste file (references liked and disliked, allowed tokens, numeric caps, listed deliberate departures, archetype and adjectives), (c) two or three scored example screens. It scores each criterion 0, 1 or 2 with a one line evidence note naming the element. Max 20 with 10 criteria. Suggested bar: 16 or more passes; any criterion at 0 on C1, C2 or C9 fails regardless of total. Calibrate against a human's scores on 10 screens before trusting it. [inferred]

| # | Criterion | 0 | 1 | 2 |
|---|---|---|---|---|
| C1 | Token fidelity | Colors, fonts or spacing appear that are not in the token list | Mostly tokens; 1 to 2 stray values | Every color, font size and space value maps to a named token |
| C2 | Constraint caps | Any cap broken (fonts, accent colors, CTAs, sections) | All caps met but one is at the limit with clutter | All caps met with room to spare |
| C3 | Forbidden defaults | Two or more listed defaults present (for example purple gradient, Inter, card grid, stat strip) | One listed default present | None present |
| C4 | Reference match | Looks like the disliked samples or like no reference | Shares some traits with liked samples; reviewer cannot name which ones | Reviewer names at least 3 specific traits borrowed from liked samples, none from disliked |
| C5 | Familiar base | Standard jobs (nav, search, forms) break convention without a listed bet | One unlisted deviation | All standard jobs follow convention; deviations are only the listed ones |
| C6 | One earned novelty | No distinctive element, or novelty everywhere | A distinctive element exists but competes with another | Exactly one clear distinctive move, listed in the file, and the rest is quiet |
| C7 | Hierarchy and grouping | Reviewer cannot say what is read first; groups unclear | Reading order right but spacing between groups is not clearly larger than within groups | First, second and third reads match the intent; between group space clearly exceeds within group space |
| C8 | Choice load and depth | More than one primary action, or a choice list above the file's cap, or secondary options more than 2 reveals deep | Within caps but a secondary action looks as loud as the primary | One primary action, choices within cap, secondary options at most 2 reveals deep |
| C9 | Task works | Reviewer cannot complete the main task | Completes it with a wrong turn or missing state (empty, error, loading) | Completes it directly; empty, error and loading states exist |
| C10 | Honest, minimal content | Placeholder text, unexplained elements, or claims the product cannot back | Real copy but 1 to 2 elements with no clear job | Real copy; every element justified in one sentence; no overclaim |

Notes for the reviewer: score what is on screen, not what the generator says it intended. Do not give visual points for polish until C9 is scored (aesthetic usability effect). Report the lowest two criteria first with a concrete fix each. [derived]

Where each criterion comes from: C1 (Vercel, OpenAI, Geekyants), C2 (OpenAI), C3 (Anthropic, OpenAI), C4 (OpenAI, Anthropic, prg.sh), C5 (Jakob's law), C6 (MAYA, Berlyne, Anthropic originality), C7 (Gestalt, fluency), C8 (Hick, progressive disclosure), C9 (aesthetic usability effect, Anthropic functionality), C10 (Rams).

## 5. Weakest claims, flagged

1. The Shannon redundancy versus entropy framing: no opened source supports it for design. [inferred]
2. The inverted U sweet spot: the one study I opened found it only for some measures (beauty of music), not others. Use as a heuristic. [observed]
3. MAYA detail: the Atlantic article could not be opened; only Wikipedia's citation and phrase were read. [observed for phrase; rest inferred]
4. First click, mood board, character exercise, paired comparison, reaction card procedure and participant counts: mostly search summaries or vendor pages, no opened academic source. [inferred]
5. Sample sizes: none sourced for semantic differential, archetypes, mood boards, first click. Five second test numbers are one vendor's advice.
6. The 80 percent and 50 percent thresholds (Lyssna) are vendor heuristics, not research.
7. The rubric in section 4 is untested; thresholds and numbers (2x spacing, caps) are my suggestions.
8. UICrit and the "LLM judges do not match humans" claim: search summary only.
9. Brand archetype list is from a retail blog summary, not the book.
