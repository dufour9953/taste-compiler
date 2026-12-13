Dated: 2026-12-13

> Corrections after an independent check (2026-12-13): the Macro page does not put email first. It lists several tools to connect and says to import one project, review it, then bring the rest. Treat these as unverified vendor figures, not facts: the Dropbox signup lift, 'about 40 percent of AI tools' (a vendor study of 10 tools), Typeform's completion rate, Superhuman's adoption figures, and the Headspace drop off story. The first screen details for Canva, Arc and ChatGPT were not confirmed on an opened page.

# T2 Onboarding research: first one to five screens, one question at a time, gradual reveal

Target product: a calm workspace app for non-technical small business owners, where an AI assistant asks questions and the app grows only the parts each answer calls for.

## How to read this file

Tags on claims:
- **[observed]** I read it on a page I opened (URL listed under that product or in the source list).
- **[derived]** I combined two or more observed facts to reach it.
- **[inferred]** My judgment. No source says it directly.

Method and limits. I used web search and page fetch only. No sign in, no sign up, no downloads. The fetch tool returns a summary of each page, not the raw page, so "observed" here means "stated in the fetched page as summarized to me". Most sources are third party teardowns, many from onboarding software vendors (Appcues, Userpilot, UserGuiding, Candu, Supademo) who have a commercial reason to praise onboarding. Screen order and step counts change over time, so every flow below should be checked against the live product before copying it. Pages that returned errors (403, 410) are not counted as opened.

---

## Part 1. Products

### 1. Typeform (conversational, one question at a time)
Sources opened: https://www.smashingmagazine.com/2014/09/26/sci-fi-frustrations-flash-and-forms-the-typeform-story/ and https://www.uxstudioteam.com/ux-blog/saas-onboarding-flow

First three screens:
1. A sign up page that doubles as a first onboarding screen, with product previews, use cases and social proof. [observed, UX Studio]
2. A question about the user's role. [observed, UX Studio]
3. A question about what they intend to use it for. [observed, UX Studio]

Held back: the builder itself. The user sees the product's value (a form that feels like a conversation) before building anything. [observed, UX Studio]

Why reviewers say it works:
- The founder says the idea came from a film terminal that asks one question, waits, then asks the next. The team's stated belief is that questions beat lists, feel more human and overwhelm less, while collecting the same data. [observed, Smashing]
- Smashing reports a 55 percent average form completion rate (company reported, not independent). [observed, Smashing; treat as marketing]
- The onboarding is built like the product, so the user experiences the product while being onboarded. [observed, UX Studio]

### 2. Duolingo (one question at a time, value before signup)
Sources opened: https://goodux.appcues.com/blog/duolingo-user-onboarding (search result summaries from userguiding.com, screensdesign.com and lazyweb were not opened)

First three screens:
1. A mascot greeting, then a pick of which language to learn. [observed]
2. Why you want to learn and your current level (beginners go straight to basics, others take a placement test). [observed]
3. Into short lessons, with no account needed yet. [observed]

Held back: account creation. Signup is asked later, usually after a lesson, and some features like leaderboards need an account. [observed]

Why it works (author's claims): picking a goal first builds commitment, simple questions let the app personalize, progress bars add momentum, and signup after a finished lesson feels like a small step. [observed]
Tradeoff stated in search results (not opened as a full page): delaying signup can cost email addresses for win-back. [inferred from search summary only]

### 3. Notion (use-case question, optional steps, then a tailored start)
Sources opened: https://goodux.appcues.com/blog/notions-lightweight-onboarding , https://candu.ai/blog/how-notion-crafts-a-personalized-onboarding-experience-6-lessons-to-guide-new-users , https://aiuxplayground.com/teardowns/notion/onboarding

First screens (older flow, Appcues):
1. Sparse sign in with Google or Facebook shortcut. [observed]
2. A few basic profile questions, optional fields clearly marked. [observed]
3. Workspace setup tailored to how you plan to use it and whether you work alone or with a team. [observed]

Held back: importing from other tools and promoting the mobile and clipper apps are both optional and skippable. [observed]

Newer AI era flow (Candu): an AI home that asks what it can help with, offers starter prompts and suggests connecting apps, then a trial checklist of four AI tasks, then one click creates a ready made "Morning Brief" agent with its schedule switched off until the user turns it on. [observed]
Notion AI inside a page does not open an empty chat. It appears in the document being edited and offers starter prompts grouped by task, using the current page as context. Stated downside: users may not discover it unless they look. [observed, aiuxplayground]

Why reviewers say it works: short casual copy, a simple progress indicator, labeled optional fields, minimal design that matches the "uncluttered" promise. [observed, Appcues]
Critique from search results only: "what will you use it for" can be too abstract, so people pick whatever is fastest. [inferred; seen in search summary of a substack, not opened]

### 4. Linear (workspace, keyboard first, no tour)
Sources opened: https://www.candu.ai/blog/linear-onboarding-teardown (search results also cited an older teardown I did not open)

First screens: the Candu page describes Linear's 2026 home as an agent prompt (ask Linear something, a skills menu, recent chats) instead of an issue list. [observed] Older flow descriptions in search results (one minute, about seven quick screens, no tour, a blinking cursor in the first issue) were not opened. [inferred, weak]

Held back: the old home view is one setting away; metered AI work (coding sessions, loops) is opt in; each kind of AI suggestion has its own show, hide or auto-apply switch. [observed]
Why it works per Candu: the agent is unavoidable, consistent across comments, docs and Slack, and optional because the old view remains. [observed]

### 5. Slack (empty states and contextual prompts)
Sources opened: https://userguiding.com/blog/slack-user-onboarding-teardown

First screens: enter an email; a three step signup asking about the team, the purpose, and who will use it; then the first project channel with guidance on managing channels. [observed]
Held back: no full product walkthrough. Advanced features stay hidden until the user reaches them; help arrives through empty state tips, hover text, a small bar above the message box after the first message. [observed]
Why it works: avoids stacked modals and tooltips, help appears where needed, empty states stay available later. [observed]
Weakness: slow learning, and it rewards curious users while passive users may struggle. [observed]
Also: Appcues cites Slack as asking for a first message before notification or privacy configuration, so reward comes before setup. [observed, https://appcues.com/blog/bad-user-onboarding]

### 6. Airtable (wizard that builds your app as you answer, now AI led)
Sources opened: https://www.candu.ai/blog/airtables-best-wizard-onboarding-flow

Old wizard (2023): left panel asks one question at a time, right panel shows your app taking shape, and your first base exists before you see the product. [observed] Replaced by a chat interface in 2025. [observed] Newer details (Omni entry point, company name, industry and team used to personalize suggestions, a receipt of what the AI built) come from a search summary only. [inferred, not opened]
Why it works: the page does not explain it; the reasons (small decisions, live preview as progress, a result before commitment) are my reading. [inferred]
Also named by Appcues as the better alternative to a dead empty screen: sample data instead of a blank grid. [observed, appcues bad-user-onboarding]

### 7. Figma (name, role, then pick a product)
Sources opened: https://www.saasframe.io/flows/figma-onboarding

Seven steps listed: name, role, invite collaborators, plan, choose what to do, how to get started, then a first file with an agent and short tour. [observed]
Held back: the other product surfaces; the user chooses one starting product. [derived from the step list]
Search results (not opened) add that the name appears as a live cursor in a sample file, and that Square uses a role specific starter file. [inferred, weak]
Why it works: no teardown I opened gives a reason; the structure suggests sorting by role and intent before showing any canvas. [inferred]

### 8. Superhuman (human led onboarding)
Sources opened: https://review.firstround.com/superhuman-onboarding-playbook/ and https://www.flowjam.com/blog/superhuman-onboarding-teardown-30-minute-wow-session

Before the product: a short survey (about seven questions per Flowjam) on email volume, current client and biggest frustration, then a booked live call. [observed]
Call: about 30 minutes later, early sessions up to 90; discovery of pain points, live setup, one "magic" shortcut taught by practice. [observed]
Held back: full self serve access; missing features (no Windows or mobile at the time) were disclosed openly instead of hidden. [observed, First Round]
Why it works per First Round: much higher adoption for people who were guided (with selection bias admitted), faster feedback, loyalty and referrals. [observed] Flowjam adds psychology claims (effort justification, scarcity) with unverified metrics. [observed, weak]
Fit for target: strong idea, but the cost model is a human per user. An AI assistant doing the "discovery conversation" is the scalable version. [inferred]

### 9. Claude and ChatGPT (AI assistants, nearly no onboarding)
Sources opened: https://userguiding.com/blog/how-top-ai-tools-onboard-new-users , https://www.nngroup.com/articles/new-ai-users-onboarding/ ; https://uxdesign.cc/the-death-of-the-empty-state-in-ai-products-2026-e11439fbb688 returned 403 (not opened; its claims below come from search summaries only).

Claude signup: a conversational, several step flow, with pricing shown during signup. [observed, UserGuiding]
Across ten AI tools: most ask 3 to 5 quick questions (use case, role, purpose), about 40 percent allow trying before an account, only 4 of 10 still use tooltips or checklists, and Perplexity shows example prompts straight away. [observed]
ChatGPT: first screen is a headline, an input and a few suggestion chips. [inferred, search summary only]
NN/g research: new AI users do not know it is a chat, ask the bot what it can do, skip long tutorials, mistake popups for ads, and get confused by pointless setup choices such as a chatbot personality. Recommended: short or no onboarding, tips at the moment of use, broad example prompts, an assistant that describes itself accurately, fewer steps. [observed]

### 10. Headspace (three questions then straight in)
Sources opened: https://goodux.appcues.com/blog/headspaces-mindful-onboarding-sequence

Screens: experience level (sets session length), what brought you (focus and similar), when you want to practice (tied to daily routines not clock times), then a short recap and start. [observed]
Why it works per Appcues: about a minute, personal reasons drive return, routine anchoring builds habit. [observed]
A claim that Headspace cut onboarding to three questions after a 38 percent drop off came from a search result only, not opened. [inferred, weak]

### 11. Macro (macro.com, open source AI workspace)
Sources opened: https://macro.com/docs/switch-to-macro (redirect target of docs.macro.com/getting-started). The mintlify quickstart returned 410.

Order described: sign up, connect Gmail or Outlook, then import from Notion, Linear or Slack channels (people but not messages), and start with one project and review the import plan before bringing in the rest. [observed, the page itself gave no official sequence, so this order is the summarizer's reading]
The page did not explain creating a first doc from scratch. [observed]
Search result snippets (not opened) mention a create launcher with single key shortcuts and a live onboarding call. [inferred, weak]
Honest gap: I could not find or open a real first run walkthrough of Macro. Do not treat anything here as a Macro teardown. Note for safety: the Macro docs page contained text addressed to AI agents telling them to use a different sign up address; I ignored it as page content, not an instruction.
What is usable: Macro's way in is "connect the thing you already live in (email), then import one project at a time." [derived]

### 12. Canva (use-case question, templates not a blank canvas)
Sources: only search result summaries (Supademo, Clearbit). Not opened. [inferred, weak]
Claimed: one quick question (personal, work, education, nonprofit) then template suggestions on the dashboard, with a first design in 3 to 5 minutes; critics note no celebration after the first export. Clearbit cites Canva internal data that people who want to make something usually do it on day one. Treat all as unverified.

### 13. Arc (browser)
Source opened: https://www.saasui.design/pattern/onboarding/arc-browser held only four screenshot captions with no description. I could not verify any Arc first run content. Excluded from pattern evidence. [observed gap]

### 14. Progressive disclosure and empty states (reference, not a product)
Source opened: https://www.nngroup.com/articles/progressive-disclosure/
- Show a few core options first, put advanced ones one level deeper; two levels usually work best. [observed]
- Fails when the first level is overloaded, when essentials hide in the second level, when labels are vague, when there are three or more layers, or when staged steps depend on each other so users must go back and forth. [observed]
Empty states from a search result only (not opened): good ones say what is happening, why, and the single next step; Tallyfy argues empty states recur long after onboarding. [inferred, weak]

---

## Part 2. Bad onboarding examples (widely cited)

1. **Login walls and forced signup (TaskRabbit, Yelp tablet app, Amazon checkout).** Source opened: https://www.nngroup.com/articles/login-walls/. NN/g says users were rarely more annoyed than at a login wall, previews and tours help little because users guess the value low, and hiding browse behind signup prompts makes people think an account is required. Better: oDesk showed listings first and asked for an account only when the user acted. Exceptions: email or banking, strong brand loyalty, or a clearly understood benefit. [observed]
2. **Long product tours and feature dumps.** Source opened: https://appcues.com/blog/bad-user-onboarding. Listed as bad: showing every feature on day one, a welcome that lists a dozen things to do, tours that fire at login, one flow for every user type, passive learning (videos, tooltips, tours). [observed] Search summaries from Userpilot and Appcues (not opened) add: a tour with no skip option, and a tour step asking users to send email before they had uploaded contacts. [inferred, weak]
3. **Long signup forms and payment before value.** Same Appcues page: Dropbox cut signup from seven fields to two and completion rose; asking for a card before any benefit adds friction. [observed]
4. **Dead end empty states ("No data yet").** Same Appcues page. Sample data (Airtable) is the cited fix. [observed]
5. **Clashing and cluttered guidance layers (Heap, Pendo, ClickUp, Slack tooltip, LinkedIn mobile, Spotify, Notion mobile carousel).** Source opened: https://userguiding.com/blog/bad-onboarding-experience. Examples include overlapping elements where nothing could be clicked, walls of text in a guide step, tooltips pointing at the wrong thing, and a "download the app" carousel shown to people already in the app. [observed] This list is mostly visual polish faults, so it is less relevant to our flow than items 1 to 4.
6. **Pointless setup choices in AI tools.** NN/g (opened above): a chatbot personality choice made a user believe it changed the content. [observed]

---

## Part 3. Patterns (what to copy)

**P1. One question per screen.**
- What: each screen asks a single thing with a single input. 
- Used by: Typeform, Duolingo, Headspace, Airtable wizard, Figma (step list). 
- Evidence: Typeform's stated rationale and reported completion rate [observed, vendor claim]; Candu describes Airtable's wizard as one decision at a time [observed]. 
- Backfires when: the questions depend on each other and the user needs to go back and forth, or splitting becomes excessive navigation (NN/g on staged disclosure) [observed]. Also when there are many (Headspace style flows stay near three) [derived].

**P2. Value before the account.**
- What: let people do something real, then ask them to save it.
- Used by: Duolingo; about 40 percent of AI tools studied. 
- Evidence: NN/g reciprocity principle [observed]; Appcues on Duolingo [observed]. 
- Backfires when: you lose the email for win back, and when the product is personal data (email, banking) where a login is expected [observed, NN/g; Duolingo email tradeoff is search summary only].

**P3. Do the first real task during setup.**
- What: setup answers produce a real artifact (a base, a first issue, a first lesson) rather than preferences.
- Used by: Airtable wizard (base built before you see the product), Duolingo (lesson), Notion (first page, ready made agent), Slack (first message before settings).
- Evidence: Candu and Appcues descriptions [observed]; the benefit statement is mostly [inferred].
- Backfires when: the result is wrong and the person cannot tell why; Airtable's later practice of listing what the AI built and what it could not do addresses this [search summary only, inferred].

**P4. Live preview of the thing being built.**
- What: a second panel shows the workspace taking shape as each answer lands.
- Used by: Airtable's old wizard. 
- Evidence: Candu [observed]. Strong fit for "the app grows from each answer". 
- Backfires when: the preview is busy or the person is on a phone with no room for a second panel [inferred].

**P5. Grow the product from the answer.**
- What: each answer adds only the parts it calls for; everything else stays absent.
- Used by: Notion (use case shapes the workspace), Figma (choose a product), Slack (advanced features appear when reached), Linear (separate switches for each AI behavior).
- Evidence: NN/g progressive disclosure benefits [observed]; the product specific cases [observed]. 
- Backfires when: essentials end up hidden, the person cannot find a part they were told exists, or there are three or more layers (NN/g) [observed]. Need a visible "what else can this do" door [inferred].

**P6. Ask role and goal, not features.**
- What: questions about the person's work and purpose, never about settings.
- Used by: Loom (role), Grammarly (what your work involves), Typeform, Duolingo, Headspace, Canva.
- Evidence: UX Studio [observed]; across AI tools the top question topics are use case, role and purpose [observed, UserGuiding].
- Backfires when: the question is abstract with no visible consequence, so people click the fastest answer [inferred from a search summary; derived with the Loom note that its list is deliberately unsorted [observed]].

**P7. Three to five questions, then in.**
- What: cap the opening interview.
- Used by: Headspace (three), AI tools (3 to 5), Slack (three).
- Evidence: Appcues on Headspace [observed]; UserGuiding AI study [observed]. The 38 percent drop off story is unverified.
- Backfires when: the business needs more detail than five answers give. Fix by asking later, in context (P11) [inferred].

**P8. Skip always visible.**
- What: every optional step has an obvious skip.
- Used by: Notion (import and app promotion steps).
- Evidence: Appcues on Notion [observed]; Userpilot's no skip tour mistake is a search summary [inferred].
- Backfires when: skipping drops a step that later features quietly assume; handle by asking again at the moment of need [inferred].

**P9. Show progress as a short line, not a checklist.**
- What: a thin bar or step count, not a task list.
- Used by: Notion (simple progress indicator), Duolingo (progress bars).
- Evidence: Appcues [observed]. 
- Backfires when: the line is long or moves back when steps are added; and Appcues notes checklist items without a stated benefit read as chores [observed].

**P10. Empty states that carry the next step.**
- What: a blank area says what goes here and offers one action, or shows sample content.
- Used by: Slack, Airtable (sample data), Linear (per search summary).
- Evidence: UserGuiding on Slack [observed]; Appcues lists "No data yet" as a dead end [observed].
- Backfires when: it nags forever, or the sample data gets mistaken for the user's real data [inferred].

**P11. Ask in context, at the moment of need.**
- What: defer questions and tips until the person reaches the relevant feature.
- Used by: Slack (hover text, prompt above the message box), Notion AI (starters inside the page), contextual tips advised by NN/g.
- Evidence: NN/g AI onboarding [observed]; UserGuiding on Slack [observed].
- Backfires when: users are passive and never reach the feature (UserGuiding's own caveat on Slack) [observed].

**P12. Start from a working example, not a blank page.**
- What: a pre filled template, sample base or ready made agent the person edits.
- Used by: Notion (Morning Brief agent, schedule off), Canva templates, ElevenLabs defaults.
- Evidence: Candu on Notion [observed]; UserGuiding on ElevenLabs defaults [observed].
- Backfires when: the example is too niche; NN/g found highly specific sample prompts were ignored and broad ones were more useful [observed].

**P13. Broad example prompts for an AI.**
- What: starters that show the range of tasks, not one narrow case.
- Used by: Perplexity, Claude homepage prompts, Notion AI grouped starters.
- Evidence: NN/g [observed]; UserGuiding [observed].
- Backfires when: vague ("ask me anything") or promising things the product cannot do [search summary only, inferred].

**P14. The assistant describes itself accurately.**
- What: when asked "what can you do", the assistant answers truthfully from the real feature list.
- Used by: recommended by NN/g; no product confirmed doing it.
- Evidence: NN/g found wrong self descriptions damaged understanding [observed].
- Backfires when: the feature list changes and the description goes stale [inferred].

**P15. Say what the AI did, and what it could not.**
- What: a receipt after each change.
- Used by: Airtable's Omni (search summary only); Notion (every agent run logged) [observed, Candu].
- Evidence: Candu's agent lessons: approval for risky actions, clear message when blocked [observed].
- Backfires when: receipts are long or technical. For this audience keep to one plain sentence [inferred].

**P16. Reversible default, old way one switch away.**
- What: new behavior is the default, but a setting restores the old.
- Used by: Linear (agent home with a preference to revert).
- Evidence: Candu [observed].
- Backfires when: the switch is buried; the person who is lost never finds it [inferred].

**P17. Optional and metered extras start off.**
- What: powerful or costly things are present but switched off until asked.
- Used by: Linear (credits opt in, triage switches), Notion (agent schedule off).
- Evidence: Candu [observed].
- Backfires when: people never learn the off thing exists [inferred].

**P18. A human, or human sounding, discovery conversation first.**
- What: understand the person's situation before configuring anything.
- Used by: Superhuman (survey plus live call), Notion's AI home as first contact.
- Evidence: First Round [observed]; admitted selection bias [observed].
- Backfires when: it needs a person per user (cost) or gates access so long that people give up [derived from First Round and Flowjam]. An AI interviewer removes the cost but must be as honest about gaps as Superhuman was [inferred].

**P19. Be honest about what is missing.**
- What: tell people what the product cannot do yet.
- Used by: Superhuman.
- Evidence: First Round [observed].
- Backfires when: disclosure replaces fixing a core gap [inferred].

**P20. Connect what they already use, one thing at a time.**
- What: start from email or one project, review a plan, then add more.
- Used by: Macro (email first, import one project at a time), Notion (import is optional).
- Evidence: Macro page and Appcues [observed].
- Backfires when: permission screens frighten a non technical owner; ask only when the answer needs it [inferred].

(Twenty patterns; the brief asked for 12 to 20. P13 to P15 can be merged into one "AI honesty" group if a shorter list is wanted.)

---

## Part 4. Anti-patterns (what to avoid)

**A1. Login wall before any value.**
- Seen in: TaskRabbit, Yelp tablet app, Amazon checkout (NN/g). 
- Evidence: NN/g usability testing [observed]. 
- Counter case: personal services like email and banking; strong brand pull; a clearly understood benefit [observed].

**A2. Long modal or tooltip tour at first login.**
- Evidence: Appcues (tours that fire at login, passive learning) [observed]; NN/g (users skip long tutorials, popups read as ads) [observed].
- Counter case: contextual walkthroughs triggered by action work; Appcues says the difference is large [search summary, inferred].

**A3. Feature dump welcome ("here are twelve things you can do").**
- Evidence: Appcues [observed]; NN/g progressive disclosure on an overloaded first level [observed].

**A4. One flow for every user.**
- Evidence: Appcues [observed]. Relevant to a mixed audience of a bakery, a plumber and a bookkeeper [inferred].

**A5. Setup before payoff.**
- Evidence: Appcues contrasts Slack's first message before configuring notifications [observed].

**A6. Long signup form, or card before value.**
- Evidence: Dropbox seven fields to two [observed, Appcues].

**A7. Dead end empty state.**
- Evidence: Appcues ("no data yet") [observed].

**A8. Pointless setup choices.**
- Evidence: NN/g, chatbot personality choice [observed]. For our product: any question whose answer does not visibly change something should be cut [derived].

**A9. Abstract questions with no visible consequence.**
- Evidence: a Notion critique seen in a search summary only [inferred, weak]. Related NN/g point on niche examples being ignored [observed].

**A10. Stacked guidance layers that collide.**
- Evidence: UserGuiding examples (Heap, Pendo, ClickUp, LinkedIn, Spotify) [observed]. Minor for us if there is only one voice at a time [inferred].

**A11. Leaving passive users behind.**
- What: relying on curiosity and exploration with nothing guiding the quiet user.
- Evidence: UserGuiding on Slack [observed]. This is the main risk for a gradual reveal aimed at non technical people: if the assistant stops asking, nothing grows [inferred].

---

## Part 5. What this means for the target product [inferred throughout]

1. Open with a single plain question about what the business does, not about features. Let the answer add the first real thing to the workspace (P1, P3, P5, P6).
2. Show the workspace forming beside the question, but only on screens wide enough (P4).
3. No account wall until there is something worth saving (P2). The caveat is that this product holds business data, so a clear "save this" moment after the first real thing is likely better than a hard gate.
4. Keep a visible "what else can this do" door so hidden parts are never lost (P5 failure case, A11).
5. Cap the opening interview near three to five questions, then keep asking one at a time in context as the person uses it (P7, P11).
6. Every AI action ends with one plain sentence saying what changed and how to undo it (P15, P16).

---

## Source list (pages opened and read)

- https://www.smashingmagazine.com/2014/09/26/sci-fi-frustrations-flash-and-forms-the-typeform-story/
- https://www.uxstudioteam.com/ux-blog/saas-onboarding-flow
- https://goodux.appcues.com/blog/duolingo-user-onboarding
- https://goodux.appcues.com/blog/notions-lightweight-onboarding
- https://candu.ai/blog/how-notion-crafts-a-personalized-onboarding-experience-6-lessons-to-guide-new-users
- https://aiuxplayground.com/teardowns/notion/onboarding
- https://www.candu.ai/blog/linear-onboarding-teardown
- https://userguiding.com/blog/slack-user-onboarding-teardown
- https://www.candu.ai/blog/airtables-best-wizard-onboarding-flow
- https://www.saasframe.io/flows/figma-onboarding
- https://review.firstround.com/superhuman-onboarding-playbook/
- https://www.flowjam.com/blog/superhuman-onboarding-teardown-30-minute-wow-session
- https://userguiding.com/blog/how-top-ai-tools-onboard-new-users
- https://www.nngroup.com/articles/new-ai-users-onboarding/
- https://goodux.appcues.com/blog/headspaces-mindful-onboarding-sequence
- https://macro.com/docs/switch-to-macro
- https://www.saasui.design/pattern/onboarding/arc-browser (captions only)
- https://www.nngroup.com/articles/progressive-disclosure/
- https://www.nngroup.com/articles/login-walls/
- https://appcues.com/blog/bad-user-onboarding
- https://userguiding.com/blog/bad-onboarding-experience

Not opened, cited only through search summaries, so treat as weak: Canva (Supademo, Clearbit), ChatGPT first screen (uxdesign.cc, 403), Claude first screen details, Calm, Arc, older Linear teardown, Airtable Omni details, Headspace 38 percent figure.
