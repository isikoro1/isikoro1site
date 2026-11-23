# isikoro.dev portfolio

- Main listing: index.html. Cards are grouped by recommended/apps/websites/games/tools panels.
- Appearance: style.css. Reuse the existing work-card and work-placeholder classes.
- Haskell Lab source: isikoro1/tools, directory haskell-lab.
- The games/ submodule points to isikoro1/games. Edit game code in that repository.

## Publish

GitHub Pages builds main. CNAME holds the existing domain.
After updating games, move the submodule pointer to the tested commit in that
repository, commit the pointer here, and verify the public game URL.
Do not copy game HTML into this repository or point public cards at owner-only Sites.

    git submodule update --init --recursive
    git -C games fetch origin main
    git -C games checkout <tested-commit-sha>
    git add games

Keep unrelated cards and the existing publication setup intact.
