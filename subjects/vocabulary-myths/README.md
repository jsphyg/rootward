# Vocabulary Myths

103 Greek and Norse myths retold as short stories that teach 524 SAT-level words, with tap definitions, a quiz after each story and one review quiz for all the words. One page per story, plus a contents page and `review.html`.

- `site/`: the built pages, copied to `docs/vocabulary-myths/` during publication. Don't edit by hand.
- `source/stories/`: the text of each story. `[[word]]` or `[[word|form]]` marks a vocabulary word. Story 1 lives in `page.html`, which is also the template for the rest.
- `source/data*.js`: word definitions, and each story's title, quiz and notes. From set 3 on, a question lists the right answer first and the build deals out the positions.
- `source/art*.js`: one drawing per story.
- `source/review-questions.txt`: a fresh sentence for every word, for the review quiz. `review-data.mjs` holds words too close in meaning to be offered against each other.
- `source/index-page.html`, `index.css`, `index-hero.svg`: the contents page.

After a change, run `sh subjects/vocabulary-myths/source/build.sh` (needs Node, no packages), then publish as usual. The build stops if a new word isn't used twice, or if a question or a word is missing.

To add stories: add the id to `ORDER` and `SETS` in `build.mjs`, the text, the data and a drawing, fresh sentences in `review-questions.txt`, and update the counts and set buttons in `review.mjs`.
