# Offline lesson checks

With Node 24+ and the standalone CLI on PATH, run `node --test` here. The
test uses the documented draft and lexicon without login, speech or import.

For a manual check, use a coffee invitation as the topic. Compare the `guidance`
output for each case, with the options the skill describes, against this table.
CLI validation checks the files and warns about level, length and vocabulary
limits, leaving other teaching choices to the author.

| Selected context | Expected decision |
| --- | --- |
| Unknown, first, empty history, rich pace | Start with the invitation. A name is free and a one-word acceptance works. |
| A0, first, second lesson in this pack | Build on the invitation using early guidance. |
| A0, early, one studied word | Reuse that word where natural and keep new material small. |
| A0, regular, empty summaries | Keep regular and use familiar everyday frames. |
| A1, late, one summary, tight pace | A comparison can fit. Keep the supplied pace and stage. |
| Korean A1, mid, guidance in space-separated words | Check the supplied limit in words and allow a recent event. |
| A0 without a stage, only unopened lessons | Use first. With evidence of practice, pass `--stage early`. |
| A1 without a stage | Use early grammar and short, breathable lines. |
| B1, old snapshot with marked words and an overdue lesson | Keep the invitation natural even if no words from the list fit and nothing new is needed. |
| Same snapshot, learner asks to review turning down an invitation | Practise declining and suggesting another day. |
