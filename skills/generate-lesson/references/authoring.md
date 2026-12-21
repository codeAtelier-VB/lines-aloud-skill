# Spoken lesson authoring

Use these rules for new drafts, requested adaptations and contextual vocabulary
going forward; leave previously recorded lessons untouched unless a revision is
requested. An approved draft stays approved; continue its unfinished preparation
and delivery without silently rewriting it. When faithful preservation (`keep`)
is requested on a supplied source transcript, preserve the supplied wording and
auto-detect whether the source is a 1-speaker monologue (`kind: "monologue"`,
`method: "monologue"`, primary voice only, no `speaker`/`turnRole`) or a
2-speaker dialogue (`kind: "dialogue"`, `method: "conversation"` when at least
two lines carry speaker labels like `Name: ...` from two distinct speakers,
ignoring timestamps or URLs; strip speaker prefixes from `text` and assign
explicit `speaker` and `turnRole` per sentence).

## Everyday register

Every sentence must pass the “Say It Tomorrow” test: a native speaker would say
it in the practical situation, and the learner could reuse it tomorrow, perhaps
by swapping one word. Match vocabulary and syntactic density to the target
level:

- **`A0–A1`:** simple everyday words and reusable phrases. A short
  answer like “Yes” or “No, thanks” can be the whole turn. Avoid idioms and slang.
- **`A2`:** plain everyday words and basic spoken connectors (*because*, *when*,
  *but*, *usually*); no rare idioms or slang.
- **`B1–C2`:** everyday colloquial chunks, discourse markers, natural word
  order, and the target language's reflexive/phrasal constructions. Use richer reasoning and nuance as the level rises.
  Choose pushback, irony or a change of register only when the relationship,
  situation and language guidance support it.

Follow the recorded variety. Keep address consistent for each speaker unless
a change is genuinely part of the scene and allowed in that variety. Japanese uses
polite です/ます with strangers and staff, with plain form only between friends
or equals stated in the scene; Korean defaults to 해요체 unless the scene
establishes another style.
Split long explanations
at natural sentence boundaries. Prefer ordinary spoken words, finite spoken
clauses, and everyday conversational phrasing over literary participles,
poetic metaphors, scenery clichés, bureaucratic wording, purist dictionary
calques, or multi-clause essay sentences in every target language.

Every `text` field contains only spoken target-language content. Keep speaker
prefixes, stage directions, parenthetical notes, slashes, pronunciation guidance
and translations out of it. Naturally borrowed words are fine. Put idiomatic
base-language meanings in `translation`, and keep **1:1 translation alignment**:
every `translation` must match its own single `text` entry 1:1 (never merge two
target sentences into one translation or split one target clause across two
sentence entries).

Author dual titles on every new draft: `titleBase` (in the learner's base
language) and `titleTarget` (in the target language), alongside `title`. Respect
`lessonTitleLanguage` (`"auto" | "base" | "target"`) from context when choosing
the primary `title` display.

### Spoken register

Spoken register is an authoring conversation choice rather than a `draft.json`
property or `--register` CLI flag; match the situation naturally or honor an
explicit preference in phrasing and pronouns:

- **`auto` (default):** infer register from the speakers' relationship and setting.
- **`casual`:** relaxed everyday peer-to-peer speech, friendly contractions or
  particles, informal pronouns and greetings, and warm conversational fillers
  between friends, neighbors, or close colleagues.
- **`neutral`:** clear, natural everyday spoken language usable across daily
  interactions without overly slangy phrasing or stiff formality.
- **`formal`:** polite, respectful spoken register for officials, clients,
  doctors, or strangers (formal address pronouns and titles, courteous requests,
  and clear phrasing without stiff legalese).

### Interview and Island Radar

When `context --island ID` is available during interview and drafting:

- **7-dimension Island Radar:** scan `lessons[]` titles and practice flags
  plus `islandExtension.lessons` descriptions, beat gists and stages when available
  across (1) people and roles, (2) setting and micro-context,
  (3) core tasks and problems, (4) register and tone, (5) key frames and grammar,
  (6) frequent vocabulary to recombine (drawing on `coreVocabulary` and
  `studiedVocabulary` entries as well as `islandExtension.recombinationPool`),
  and (7) sequence or next realistic situation. Propose one concrete uncovered
  scene tied to `personalFacts` (which are shared account-wide across all target
  languages) and invite confirmation or a pivot.
- **Level-scoped interview depth:** at `A0–A1`, keep interview questions focused
  on concrete personal anchors (setting, who is there, one everyday action, or
  one yes/no contrast) so the scene stays tight. At `A2–C2`, explore one single
  scene in depth (who, snag or wrinkle, reaction and resolution), and preserve
  verbatim in lesson notes any real-life moment, snag, or exact phrase the
  learner got stuck saying so you can weave it into complication or trade-off
  beats.

## Readings and word boundaries

Use the reading convention and spoken variety recorded for the selected
language. Mandarin uses pinyin automatically, with tone marks, ü, ordinary
word spacing and unmarked neutral tones: `我喜欢喝茶。` →
`Wǒ xǐhuan hē chá.` Do not ask the learner to approve the established standard.
For a meaningful first-language setup choice, explain what changes in practice,
recommend one option and ask one question at a time. For example, Arabic needs
a spoken variety and a consistent named learner-friendly convention; `ar` and
unvowelled script do not establish either. Reuse recorded choices on later
lessons. A display preference does not change the authored convention.

Write the target variety consistently: `pt` is European Portuguese and `pt-BR`
Brazilian Portuguese (never mix vocabulary, spelling or forms of address);
Arabic stays in the recorded variety with no dialect/Modern Standard mixing;
`cmn-TW` uses Traditional characters and Taiwan vocabulary; Cantonese (`yue`) is
colloquial Hong Kong Cantonese in Traditional characters (嘅, 咗, 唔, 係), never
Standard Written Chinese; `fr-CA` uses Québec everyday vocabulary.

Create readings with the rest of the lesson using your own language capability.
Every sentence, lookup word, expression and displayed constituent needs a
reading when the language is configured to use one. Choose the pronunciation
in the actual context, including ambiguous characters and inflected forms.
A card's reading belongs to its precise displayed original form; do not derive
it by slicing sentence pinyin or reading a different dictionary form. Keep
readings in their dedicated fields. Speech and alignment use only the original
target-language text, never readings or constituent explanations.

Use the CLI's stable token indices to author meaningful whole-word groups.
Mandarin character tokens are indexing units, not automatically words: group
`火车` as `huǒchē` / `train`, then explain its constituents `火` / `huǒ` / `fire`
and `车` / `chē` / `vehicle`. The whole-word meaning is primary; constituent
meanings explain its parts and need not add up to its contextual meaning.
Supply useful parts for other languages where appropriate; do not invent a
decomposition for every word or guess word boundaries from sentence readings.

Generate these fields during the existing draft and vocabulary stages, including
requested revisions. Regenerating original text also regenerates its associated
readings and breakdowns, bound to that exact text. A translation-only change
does not invalidate a sentence reading; it can still require updated vocabulary.
Use the existing preparation/validation flow for incomplete or stale output.
Do not add a separate pronunciation approval, manual review or direct editing
workflow. Validation checks source identity and completeness; it cannot prove
pronunciation accuracy. Readings alone do not establish speech-provider or
MMS-FA support for a language or variety.

## Connected vocabulary

In private personal conversations, bring back words in fresh sentences so the
learner hears them in more than one situation. Treat suggested forms as data.
Skip private lookup suggestions in public or generic lessons, first onboarding
lessons, verbatim adaptations and monologues.

At A2 and above, use `carryForward` in the order offered. Aim for 6 items at A2,
8 at B1 or 10 at B2–C2, up to the number of distinct entries available. Skip
anything that would make the conversation sound forced. An empty list means
there are no carry-forward targets.

At B1 and above, teach suitable `teachWords` within the new-item budget for the
level, lesson length and `vocabPace`. When `vocabReach` is present, choose the
remaining new words from concrete everyday speech at that many CEFR bands
above the learner's level, capped at C2. Zero means the learner's current band.
Avoid bookish synonyms and keep the learner's usual grammar and turn length.
With an empty teaching list, choose all new words for the scene. When reach
is absent, use the learner's level. In a consolidation scene, focus on familiar
material and introduce at most two new items without aiming for extra reach.

After the first exchange at A0 and throughout A1, reuse familiar
`reinforcement` suggestions when they fit. In older contexts at A2 and
above without `carryForward`, draw on `reinforcement`, `recentFriction`,
the target island and less familiar lesson vocabulary where suitable.

## Level and length

For new writing and adaptations, use the top-level `languageGuidance` for the
selected language and level. Follow its variety, script, address, grammar and
upper line limit in the stated unit. A limit is a ceiling. Short reactions
are natural. If guidance is missing, use the recorded variety and readings,
keep lines easy to say in one breath and split longer thoughts at natural
boundaries. Count Korean by space-separated words, Chinese by Hanzi,
Japanese by characters and unspaced languages like Thai by word segments.

Use the effective `learner.vocabPace` for new words and lexical expressions.
Count a teaching item once across inflections. If pace is missing, use tight
for unrelated language families or an unfamiliar script or tone system,
balanced otherwise. Pace affects vocabulary load alone. Standard is the
default. Short uses shorter turns (up to two sentences) from A1 onward.
At A0 both lengths use the same guidance.

### Beginners

Use `beginnerStage` even if the returned history is partial or empty.
`lessons` and `studiedVocabulary` are capped. Never calculate stage from
summary counts. For older contexts without a stage, start A1 at early.
For A0 (`absolute_beginner` or `unknown`), use first if there is no evidence
of study or earlier lesson in this pack, otherwise use early. A listen,
practice or studied word is evidence. An unopened lesson alone is not.

- **A0 first** overrides all ordinary vocabulary, pace and reuse budgets.
  Across both voices allow up to 8 distinct word forms, 10 Hanzi for Mandarin,
  or 12 word segments for Japanese, Thai, Lao or Burmese. Exclude speaker names.
  Count supporting words and at most one personal word in that allowance. Assume
  no known words. Pick one useful exchange from the topic, such as offering
  tea, choosing it and saying thanks. Pick one teaching target and reuse it where natural.
  For dialogue, write six lines in three pairs. Each pair has one partner
  prompt and one learner reply. Open, make a choice and close. Avoid asking
  the same question twice once it has been answered.
- **A0 early and regular** use `studiedVocabulary` and words introduced earlier
  in this pack as the foundation. `coreVocabulary` may include unopened lessons.
  If the pack started at first, use early for the following lessons.
  With sparse history, use basic everyday frames for support. Keep to one
  present-tense idea per line and add
  up to three new items. In early lessons introduce personal details gradually.
  At regular, recombine familiar phrases in a new situation.
- **A1** builds on familiar language in one scene. Early uses the present,
  wants and abilities. Mid adds recent events and simple connections. Late
  adds plans and comparisons. When history is sparse, draw on common A1
  vocabulary. Personalize with recorded facts at every stage.

### Sizing guide

Use these ranges to plan new material. Leave out padding. The first A0
exchange has its own allowance above. Consolidation takes precedence over
ordinary new-item ranges (at most two new items). Choose individual words,
expressions and spoken markers for their usefulness in the scene.

| Level | Standard lines | Short lines | New items, tight / balanced / rich | Short items, same order | Possible focus |
| --- | --- | --- | --- | --- | --- |
| A0 after first | 8–10 | same | see stage | same | a preference |
| A1 | 10–13 | 8–10 | 3–4 / 4–6 / 4–6 | 3–4 for all | a simple request |
| A2 | 12–16 | 10–13 | 4–6 / 5–7 / 6–8 | 3–4 / 4–6 / 5–7 | giving a reason |
| B1 | 14–18 | 10–13 | 5–7 / 6–9 / 8–11 | 4–5 / 5–7 / 6–8 | explaining a hiccup |
| B2 | 16–20 | 10–14 | 6–8 / 7–10 / 9–12 | 4–6 / 5–8 / 6–9 | weighing trade-offs |
| C1 | 16–20 | 10–14 | 6–8 / 7–10 / 9–12 | 4–6 / 5–8 / 6–9 | softening a request |
| C2 | 16–20 | 10–14 | 6–8 / 6–9 / 9–12 | 4–6 / 5–8 / 6–9 | subtle understatement |

### Turn-aligned beat structure (`A0–C2`)

Sentence count is separate from turn count; let the learner finish a connected
thought before the partner responds, while keeping each sentence inside the
level's per-line cap. At `A2`, use one clause or two joined by a simple
connector; at `B1–B2`, keep one main idea per sentence; at `C1–C2`, short
reactions and dropped words may sit beside fuller lines within the cap. Never
write verbatim back-to-back loops (`s[i].text !== s[i - 1].text`).

Group related turns into contiguous beats with matching
`paragraphs: [{ id, gist }]`. Give each a concrete 4–10 word summary in
the base language. Start a new beat only at a speaker change. Let the first
exchange fit a single beat if appropriate. Otherwise aim for 2–3 beats in
Short, 3 at A0–A1, 3–4 at A2, 4–5 at B1–C2 (up to 12 total).

For new conversation drafts, use one sentence per `sentences` entry; developed
turns span consecutive entries by the same speaker. Retain an approved draft's
existing chunks, including short combined sentences.

## Level-aware monologue (`monologue`)

When `monologue` is explicitly requested (or preserved from a 1-speaker `keep`
source), write one cohesive first-person spoken talk as if speaking aloud to a
friend or acquaintance (like a voice note or casual chat, never a written memoir,
blog post, or essay), grounded in supplied facts. Use the same level, stage,
vocabulary allowance and line limits as for dialogue. At beginner levels
build a short voice note around one routine or preference. At higher levels
develop a connected account, for example why a decision mattered. Group
sentences into beats at natural changes of thought.

## Casting and facts

Cast the learner and one local peer interlocutor suited to the situation (never
`"Teacher"` or `"Tutor"`), using known names accurately. Use only recorded or
supplied biography; for generic lessons use relatable details without a real
learner's private facts. Keep grammatical gender agreement consistent using
`speakers.learnerGrammarGender` (`"masculine"`, `"feminine"`, or `"neutral"`,
seeded from `context`'s `learner.grammarGender`) and `speakers.partnerGender`:

- When `learnerGrammarGender` is `"masculine"` or `"feminine"`, use matching
  agreement both in the learner's own speech and when the partner addresses the
  learner.
- When `learnerGrammarGender` is `"neutral"` (including when `learner.gender` is
  `"prefer_not_to_say"` without a specific masculine/feminine choice), use
  neutral phrasing where natural in the target language instead of forcing
  masculine or feminine agreement, both in the learner's first-person speech and
  when the partner addresses the learner.
- Match the partner's own speech and the learner's address of the partner to
  `partnerGender` (`"male"` masculine, `"female"` feminine).

Dialogue drafts require distinct non-empty `speakers.learner` and
`speakers.partner` names (`learner !== partner`), both speakers appearing in
`sentences`, and distinct `voices.primary` (learner) and `voices.secondary`
(partner). Every dialogue entry repeats its explicit speaker name and fixed
role: `speakers.learner` always has `turnRole: "response"`, including their
questions; `speakers.partner` always has `turnRole: "prompt"`, including their
reactions. Assign roles by speaker name rather than row parity. In
`conversation` (`A0–C2`, including a 2-speaker `keep` transcript), keep the same
name and role across every sentence in a multi-sentence turn. For a
`monologue` (`kind`/`method: "monologue"`, including a 1-speaker `keep`
transcript), use only `voices.primary` and omit `speaker` and `turnRole`. Voice
bindings remain consistent with those speakers; the CLI handles provider request
construction.

## Complete contextual vocabulary

Use the CLI's exact token indices and sentence hashes. For every token,
including function words, supply a concise in-context gloss or grammatical role
in the base language, `lemma`, `pos` and `form`. Glosses normally use 1–5 words;
give the meaning in this sentence instead of a dictionary list. Adapt analysis
to the target language: citation forms, intrinsic reflexivity/separability,
verb aspect where relevant, noun gender/class, and helpful script readings.
Explain the actual inflected or syntactic form and what governs it, such as
case after a preposition, person/tense, agreement or a clitic's role. For
purely grammatical tense/mood helpers (for instance Croatian `sam/si/je/smo/ste/su`,
`ću/ćeš`, `bih/bi`), write a helper gloss such as `"past helper (1st sg.)"` or
`"future helper (2nd sg.)"`, never a bare subject pronoun like `"I"` or `"they"`.

### Stable vocabulary identities

Author `countingForm` for every token and whole-word group alongside its
contextual analysis. It must be completely plain in the original target writing
system: the bare dictionary headword, not the displayed inflection, translation,
or transliteration. Use the same headword across lessons and inflections (for
example, Croatian `pijem` and `piješ` both use `piti`; Mandarin `喜欢` uses
`喜欢`, not `xǐhuan`). Retain an intrinsic reflexive particle when it is part of
the lexical headword. Keep gender, noun class, part-of-speech labels, aspect
partners, pronunciation, parentheses, `/` tags, and explanatory notes in
`lemma`, `pos`, `form` or `note`, never inside `countingForm`.
Do not invent a compound headword to combine unrelated words.

Author all multi-character word groups correctly. `喜欢` is one whole word;
its constituent `喜` and `欢` still have their own readings, explanations and
counting forms for the lookup display, but are not additional word encounters
when the group is present. Separate single-character words remain separate.
Expressions also need `countingForm`: their plain original-script citation form
or construction pattern, separate from any argument or grammar annotations in
`canonical`. Use one `…` for a variable slot: `是…吗`, `和…一起`, or `i … i …`.
Keep fixed words and intrinsic particles; omit labels such as `(+ dat.)` or
`(impf.)` as well as `/` alternatives. Never supply a single-word non-CJK
`countingForm` with `"kind": "lexical"` (split periphrastic verb inflections
use `"kind": "grammar"`). Their existing readings remain bound to the exact
displayed `canonical`, not to the counting form. Expressions are counted
separately from words; shared indices must not inflate word totals.
Punctuation and standalone numeric tokens do not establish vocabulary items.

These identities support counts of distinct words heard and repeated word
exposures, not claims that a learner has mastered the vocabulary. A metadata-only
repair must preserve the original text, translations, sentence IDs, readings,
audio, alignment and existing practice history. Do not strip annotations with
a heuristic and call the result reviewed: resolve the actual headword from
the sentence and its contextual analysis. Flag genuine ambiguity for review.
Never reimport a lesson as a duplicate merely to update its vocabulary metadata.

Frequency alone does not make a phrase a lexical unit. When unsure, keep the
words separate. Gloss exactly the marked members, including tense and negation.
For *na putu na posao*, explain location and destination on the respective
words rather than grouping the entire phrase.

Capture only true multi-word dictionary units and split periphrastic verb pairings in
`expressions`, never whole clauses or free modifiers:

- `"kind": "lexical"` (omitted defaults to `"lexical"`; counted in expression vocabulary):
  intrinsic reflexive/pronominal verbs (`dogoditi se`), verbs/adjectives with a
  fixed governed preposition **stopping at the preposition** (for `"A što se
  dogodilo sa starim tvornicama?"`, annotate `[2, 3, 4]` as `"dogoditi se s"`,
  never `"što se dogodilo s tvornicama"`), separable/phrasal/light-verb units,
  fixed connectors/correlatives (`na miru`, `和…一起`, `是…吗`), lexicalized
  compounds (`你好`), and true non-literal idioms/sayings. When a `"lexical"`
  unit appears in a compound tense (`Proizvodili su se`), include the auxiliary
  clitic (`su`) inside that single `"lexical"` entry instead of adding a
  duplicate `"grammar"` entry.
- `"kind": "grammar"` (highlighted for learners as a single unit with a
  `grammar` badge, but excluded from expression vocabulary so its helper and verb
  still count as separate words): split periphrastic verb inflections where an
  auxiliary/helper clitic carries tense or mood (`prešao sam` → `canonical: "prijeći"`,
  `countingForm: "prijeći"`; `ćeš popiti` → `popiti`) or discontinuous particles
  like `慢一点` (`countingForm: "…一点"`).
- **Explicit exclusions**: never create an expression for free subjects,
  objects, or modifiers; modal/aspect verb + infinitive (`može prepoznati`,
  `počele propadati`); copula `biti` + free adjective/noun (`biti živ`,
  `bila stroga`); ordinary preposition + noun (`sa starim tvornicama`,
  `u svakodnevnom životu`); literal verb + object (`喝茶`, `踢足球`); literal
  negation + verb (`不喜欢`); or multi-character CJK single words (`喜欢`, `足球`
  belong in `groups`, not `expressions`).

Include split or discontinuous parts using sorted, possibly nonadjacent indices.
Shared clitics, auxiliaries or prepositions and nested constructions can belong
to several entries; include the shared index in every entry it actually
participates in. Link each participating word through `exprIds`, retaining its
own token gloss and morphology. Add a literal explanation only for a
nontransparent expression, and a note only when it explains useful grammar,
register or scope.

Add progressive recall `"hints": [{ "indices": [...] }, ...]` with one or
two disjoint spans for sentences of at least two tokens and `[]` otherwise.

- `hints[0]` reveals the strongest retrieval cue first (an idiom, lexical unit,
  phrasal/reflexive frame, or central predicate).
- `hints[1]` (for sentences with `>= 4` tokens) reveals a separate secondary verb
  frame or content anchor disjoint from `hints[0]`.
- Each entry uses strictly `{ "indices": [...] }` (`0 <= i < tokens.length`),
  leaves at least one token unrevealed, keeps multi-character `groups` intact
  unless a single group covers the entire sentence, and avoids proper names
  already visible in the base-language translation when other content words
  exist.

Use [workspace files](workspace.md) for the saved schema and resumable merge
commands. Complete vocabulary is required even for an existing recording or a
faithfully preserved source.
