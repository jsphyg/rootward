# Macbeth with help

All of Shakespeare's Macbeth, with a plain version beside every speech, tap notes, questions and a short summary of each act. One page per act, plus a contents page.

- `source/a1.txt` to `a5.txt`: the plain version, notes and questions for each act. Edit these.
- `source/source.json`: the play's words, from the Standard Ebooks edition (CC0). `extract.py` made it, and lists the four small slips that were put right from the 1623 First Folio.
- `source/build.py`: joins the notes to the text and writes `dist/`. It stops if a line is skipped or changed, or if a noted phrase isn't in the text.
- `dist/`: the built pages, copied to `docs/macbeth/` during publication.

## Notes format

`== 1.4` starts a scene. `@ 2:0-4` covers speech 2, lines 0 to 4. `>` is the plain version. A note is `kind|phrase|text`, where the kind is `o` old word, `w` word order, `t` changed meaning, `j` joke, `p` picture or `b` background. Text that starts with `unsure ` is marked as disputed. `?|question|answer` adds a question, and `EXPLAIN|` is the box at the end of a scene.

Two rules: notes don't give away what happens after the scene being read, and nothing is copied from other editions.
