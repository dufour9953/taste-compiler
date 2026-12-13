# Taste compiler

Any AI can be tasteful. It does not need taste of its own. It needs yours, written down.

This kit turns what a person likes and dislikes into one file, `TASTE.md`, that any agent can follow and a second agent can score against.

## What is here

- `index.html`, `style.css`, `app.js`, `data.js`: the compiler page. Open `index.html` in a browser. Answer a few questions, mark samples want or never, and copy the compiled taste file. No build step, no server, no tracking. Your marks stay in your browser.
- `skill/SKILL.md`: the method as a skill any agent can load.
- `research/`: agent-written research, checked by a second agent: the samples, principles and rubric came from, each with a short list of corrections from an independent check.
- `build_data.py`: rebuilds `data.js` if you change the samples.

## The idea

1. Taste is data, not magic.
2. An AI with no limits falls back on the most common answer.
3. Pointing at a sample beats describing it.
4. Aim for familiar, with one earned surprise. This is a rule of thumb, not a law.
5. The builder never scores its own work.

## Use it

1. Open the page and compile your taste file.
2. Save it as `TASTE.md` in your project.
3. Tell your agent to read it before designing anything.
4. Have a second agent score the result with the rubric.
5. Add a line to the file for every miss.

## More than one person

Each person marks the board in their own browser and copies a short code. Paste the codes into one browser and the file shows agreement, disagreement and outliers.

## Honest limits

The rubric's pass marks are untested. Several onboarding claims come from vendor write-ups. The research files tag every claim as observed, derived or inferred so you can judge for yourself.

## Licence

MIT. See `LICENSE`.
