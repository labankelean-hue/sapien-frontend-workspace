<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Design system
- All styling flows from tokens and `@utility` classes in src/styles.css (`neu`, `neu-pressable`, `neu-primary`, `neu-input`, `panel-head`); restyle there, not per page. Why: 20+ pages share these classes.
- `--background` is the solid grey desktop surface; floating surfaces (cards, modals, dropdowns) use `bg-card`, never `bg-background`.
- `neu-success` renders as the orange primary action (legacy name); green (`--success`) is reserved for status indicators.
- Card headers: a `neu overflow-hidden` card whose first child is `panel-head` (charcoal bar).
- Fonts are system Verdana/Tahoma stacks (MikroTik look), so the Electron app needs no font downloads offline.
- Brand mark is the SVG in src/components/brand/SapienLogo.tsx.
