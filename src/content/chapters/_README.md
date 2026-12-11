# Chapter intros and summaries (fix list #22, #23)

One file per chapter id (`ch5.md`), shown on the chapter page: the hook and goals above the section list,
the Markdown body as "Chapter summary" below it. Files starting with _ are ignored.

- `hook.title`: the molecule or situation. `hook.text`: one or two sentences tying it to the chapter (simple HTML ok).
- `hook.mol`: a drawing spec for src/lib/mol.js (same as a ```mol block, with `alt:` and `caption:` lines).
  Check stereo drawings with /mnt/project-files/tools/stereo_check.py.
- `goals`: 4 to 6 "By the end of this chapter you can ..." lines, each starting with a verb.
- Body: a short cheat sheet of the chapter, linking each part to its section. Same style rules as sections.
- Quote any YAML value (hook text, a goal) that contains ": ", or the build fails.
