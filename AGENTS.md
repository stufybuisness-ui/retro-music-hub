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

- Use shared retro visual tokens in src/styles.css and the existing Button variants for all app controls, so every music view retains one coherent identity.
- Keep Learn at /, Explore at /explore, and Profile at /profile with leaf-specific metadata, so each primary view can be linked independently.
- Treat profile audio uploads as session-only shell previews until a persistent service is requested; never present them as published public proof.
