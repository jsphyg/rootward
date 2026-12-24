# Building the Calculus Learning Web

    python3 build/build.py            # check everything, then write dist/calculus.html
    python3 build/build.py --check    # check only

No installs needed (Python 3 standard library). It prints ERRORS, WARNINGS and NOTES.
Errors give exit code 1, but the page is still written so you can look at it.

Optional browser test (needs Node + Playwright): renders every page and reports math KaTeX
cannot read, missing figures and script errors.

    node build/render-test.js dist/calculus.html

## What goes where

| Path | What it is |
|---|---|
| `engine/engine.html` | The engine: layout, navigation, pop-ups, quizzes, map. Same for every subject. |
| `engine/vendor/katex/` | KaTeX 0.16.11 (math display), copied into the page at build time. |
| `subject.md` | Site title, start page, intro tip, which file is the concept list. |
| `concepts/<id>.md` | One concept per file. |
| `glossary.md` | Terms and footnotes. |
| `widgets/<name>.js` (+ optional `.css`) | Figures. Each file calls `LW.widget("name", function(el, lw){...})`. A file named `_name.js` is shared code, added before the others. |
| `dist/calculus.html` | The built page (open in a browser). `calculus.artifact.html` is the same page for publishing. |

## What the checker tests

Errors: header fields missing (id, title, prereqs, big, recap, check with q / 3-4 options / answer / why);
id not matching the file name; links, `uses:`, prereqs or glossary `concept:` pointing to a page that does not exist;
`{{term}}` or `^[note]` not in the glossary (or the wrong kind); missing widget file; prerequisite loops;
unclosed `$` math or broken `[[ ]]` / `{{ }}` markup; a full page with no worked example, practice, or why on a step;
a badly shaped `:::problems` set; and, when `subject.md` has `practice_sets: yes`, a full page with no `:::problems` set.

Warnings: stub pages; a practice set with fewer than 3 problems; more than 4 prereqs; an indirect prerequisite; a concept linked more than twice on a page;
a term popped up more than once in the body; prereqs that differ from the concept list.

## Markup notes

- Header strings are read literally, so `\cdot` inside quotes is fine (this is not full YAML).
- Check-question text, options and glossary entries can hold math but not links, pop-ups or footnotes.
- A link with no text, `[[slope]]`, shows the page's title.
- A paragraph that is all italics (`*Notice: ...*`) is shown as a caption.
- `status: stub` pages show the recap and check under "Not written yet".

## Other subjects

Each subject has its own folder with the same layout. World history (pilot) lives in `subjects/world-history/`:

    python3 build/build.py --subject subjects/world-history

`subject.md` can rename the page labels, for example `labels:` with `example: Walkthrough`.
A widget can take data: put lines after `:::widget name` and close with `:::`. Each line reaches the widget
as `args.lines` (a `caption:` line becomes `args.caption`). See `subjects/world-history/widgets/timeline.js`.
KaTeX is only included when a subject uses math.

## Practice sets

At the end of "Do you have it?", a math page shows a practice set: a collapsed list of problems,
easiest first, each with its own hidden answer. Write it as one block anywhere in the body:

    :::problems
    q: Factor $x^2 - 36$.
    answer: $36 = 6^2$, a difference of two squares: **$(x - 6)(x + 6)$**.

    q: Factor $x^2 + 7x + 12$.
    answer: Multiply to 12, add to 7: 3 and 4. **$(x + 3)(x + 4)$**.
    :::

One `q:` line and one `answer:` line per problem, with a blank line between problems. Long lines may wrap
onto indented lines. Rules for what goes in a set are in style-and-rules.md, section 5b.

## Memory drills, choice notes and review

    :::drill
    type: order            (order, pairs, exact or digits)
    ask: positions         (order only: ask by position, or `any` for any order)
    show: 5                (entries in a round; digits: length)
    max: 10                (a perfect round grows up to this)
    study: no              (pairs only: quiz without a study step)
    task: What to do while studying.
    item: apple            (order)
    pair: tea = 1          (pairs; other accepted answers after |)
    line: The exact line   (exact)
    :::

A check question may add `explain: ["...", "...", "..."]`, one note per option, shown instead of `why`.
`review: yes` in `subject.md` turns on spaced review: scores are kept in the browser, and a banner lists
lessons that are due (1, 3, 7, 14, 30, then 60 days). Nothing is sent to the reader's phone.

## Pictures (live from Wikimedia Commons, nothing stored)

    :::image
    file: Rosetta_Stone.JPG
    alt: what the picture shows, for screen readers
    caption: what to notice
    credit: author, license
    :::

The page loads the picture from Wikimedia Commons when someone opens it. Where outside pictures
are blocked (a claude.ai artifact blocks them), it shows a captioned link to the picture instead.

## Pages from another subject

A subject can use another subject's pages as prerequisites, links or `uses:` chips, written `calculus:exponents`.
List each other subject in `subject.md` with its folder and its web address:

    external:
      calculus: ../.. https://jsphyg.github.io/rootward/calculus/

The build reads that page's header, so its title, "Remind me" recap and check question show on this subject's page
(links and pop-ups in the borrowed text become plain words). "Open in Calculus" opens the page in a new tab.
The checker tests that the page exists and follows the other subject's prerequisites, so "direct prerequisites only"
works across subjects. Physics (`subjects/physics-astronomy/`) and Astronomy (`subjects/astronomy/`) use this.

## Links between courses

A page header may add `see: [algebra:alg-slope]` (an idea from another course that the page uses) or
`same: [geometry:geo-pythag]` (the same idea taught elsewhere). Write each link once: it shows at the
foot of both pages, and cross-course prerequisites show on their target as "Used in other courses".
These links change no prerequisites, levels or saved progress. The list of courses is `COURSES` in
`build/build.py`; add a new math or science course there.

## Links from a myth to its short story

A Greek or Norse page header may add `story: arachne`, the name of a page in `subjects/vocabulary-myths/site/`.
The page then shows a link to that short story at its foot. For more than one, write `story: [homecoming, penelope]`. The checker tests that the story exists.

## Splitting a subject

When pages move into a new subject, two optional `subject.md` lines keep readers from losing anything:

    moved: ../astronomy https://jsphyg.github.io/rootward/astronomy/     (old subject: send old links on, keep that progress)
    carry: learning-web-physics-astronomy-v1                             (new subject: bring progress over, once)
