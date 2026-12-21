# Offline lesson checks

With Node 24+ and the standalone CLI on PATH, run `node --test` here. The
test uses the documented draft and lexicon without login, speech or import.

For a manual check, use a coffee invitation as the topic. Compare the skill's
drafting instructions against these cases. CLI validation checks the files,
leaving teaching choices to the author.

| Selected context | Expected decision |
| --- | --- |
| Unknown, first, empty history, rich pace | Start with the invitation. A name is free and a one-word acceptance works. |
| A0, first, second lesson in this pack | Build on the invitation using early guidance. |
| A0, early, one studied word | Reuse that word where natural and keep new material small. |
| A0, regular, empty summaries | Keep regular and use familiar everyday frames. |
| A1, late, one summary, tight pace | A comparison can fit. Keep the supplied pace and stage. |
| Korean A1, mid, guidance in space-separated words | Check the supplied limit in words and allow a recent event. |
| Legacy A0, only unopened lessons | Use first. With evidence of practice, use early. |
| Legacy A1, no stage or guidance | Use early grammar and short, breathable lines. |
