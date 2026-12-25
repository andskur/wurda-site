---
title: How the engine works
description: What happens inside Wurda when you search a word, write or read runes, inflect, build a name or check a verse.
---

Wurda is one library made of four engines and a core. Each engine does one job and knows nothing about the others. The core passes the work between them, reads the data files, and puts a label on every answer.

| Part | Its job | Its data |
| --- | --- | --- |
| Alphabet | Sounds, spelling and runes | Rules inside the program |
| Morphology | Word forms | Tables inside the program |
| Lexicon | The dictionary: search, meanings, origins | The dictionary pack |
| Prosody | Stress, alliteration, rhyme and verse | Rules inside the program |
| Core | Joins them, adds inscriptions and labels, checks limits | The inscription packs |

## What happens when you ask

**You write a word in runes.** The alphabet engine turns the letters into sounds, and the sounds into runes. The core then looks whether the result can be labelled attested. [Writing](/docs/engine/writing/) follows one word through every step.

**You read runes.** The alphabet engine first tries the exact spelling in the dictionary's rune index. Then it works out which words could have been written that way. The dictionary says which of them exist. See [Reading](/docs/engine/reading/).

**You search.** The lexicon engine looks through headwords, English meanings and inflected forms, allows for typing errors, and sorts the matches. See [Search](/docs/engine/search/).

**You open a word.** The dictionary gives the meanings, the origin and the sources. All forms were made by the morphology engine when the dictionary was built, so they only have to be read. The inscription packs add the objects that carry the word.

**You type an inflected form.** The dictionary's index of forms answers first. Only when the form is not there does the morphology engine take the ending off and rebuild the word. See [Word forms](/docs/engine/forms/).

**You build a name.** The core takes the name parts from the dictionary, the morphology engine joins them and makes the forms, and the alphabet engine writes the runes. See [Names](/docs/engine/names/).

**You look for alliteration or rhyme.** The prosody engine finds the stressed syllable, and the core compares it with the words of the dictionary. See [Alliteration and rhyme](/docs/engine/sound-matching/).

**You check a verse.** The dictionary says which words are nouns, verbs or small words. The prosody engine decides what is stressed and tests the lines against each metre. See [Metre](/docs/engine/metre/).

## Rules are data

The engines contain no Proto-Germanic in their code. Every spelling rule, ending and metre is a line in a data file, with a note on what it does, a source and examples. The tables on the pages of this chapter are made from those files.

This has three results:

- You can check any rule. Each answer names the rules that were used, by ID, and you find the same ID here.
- A new language is mostly new data files.
- You can load your own rules without changing the program. See [Rule files and versions](/docs/engine/rule-files/).

## What stays the same

- The same question gives the same answer, on every system. There are no random numbers, and every list has a fixed order.
- No engine opens a file, uses the network or reads the clock.
- Scores are whole numbers. They only put one list in order, so don't compare them between two questions.
- Input has a [limit](/docs/code/limits/) everywhere, so no text can keep the engine busy without end.

## Where to go next

- To call the engine from your program, start with [Libraries](/docs/code/overview/).
- For every call with its fields and a real answer, see the [call reference](/docs/reference/).
- For the source code, see [How Wurda is built](/docs/about/architecture/).
