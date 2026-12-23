# Shakespeare with help

Whole plays, annotated. Each play has the original text, a plain version beside it, tap notes, questions, and a short summary per act.

- `publish.py <folder>` builds every finished play and the shelf page into `<folder>` (used for `docs/shakespeare/`).
- `build.py <play folder> <output folder>` builds one play. It stops if any line of the play is skipped, repeated or changed, if a noted phrase isn't in the text, or if a speech has no speaker.
- `check.py <source text folder> <play folder> <built folder>` compares the finished pages with the Standard Ebooks source files again, separately from the builder.
- `extract.py <source text folder> <play folder>` reads a Standard Ebooks play into `source.json` and applies the corrections listed in `play.json`.
- `order.json` is the shelf: the order, the names and one line about each play. Macbeth keeps its own folder, `subjects/macbeth/`.

Each folder in `plays/` holds `play.json` (titles, who's who, corrections), `source.json` (the play), `a1.txt` to `a5.txt` (plain version and notes), `recap.txt` and `hero.html`.

The play texts are from Standard Ebooks, dedicated to the public domain (CC0). The plain versions and notes were written by Claude, an AI, and no scholar has checked them.
