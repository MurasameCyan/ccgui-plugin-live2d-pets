# Changelog

## 1.0.17 — 2026-11-28

### Added

- Discover local model sibling `plugin-animation-map.json` and `plugin-spatial-tap.json` after Browse, validate their fields, and import missing override blocks only on Save. Preserve existing blocks, isolate invalid files, and discard stale reads when changing or cancelling drafts.

### Changed

- Publish tag releases as non-latest pre-releases. Promote manually only after verifying the full asset set and the merged marketplace registration.

## 1.0.16 — 2026-10-29

### Fixed

- Republish the 1.0.15 runtime unchanged so the marketplace can register every runtime file. The 1.0.13 and 1.0.15 index entries pinned only `manifest.json` and `main.js`, so marketplace installs had no `vendor-*` runtimes and could not load models. GitHub Release ZIP installs were unaffected.

### Changed

- Document that updates install over the existing plugin ID. Uninstalling first clears the host's local model folder authorizations, so every local model must be selected again with **Browse**.

## 1.0.15 — 2026-10-28

### Fixed

- Cap the default Thinking phase at 30 seconds before entering the persistent Working loop, while preserving the selected variant, interaction recovery, explicit mappings, and fallback behavior.

## 1.0.14 — 2026-10-27

### Fixed

- Restore the default Thinking → Working transition after 15 seconds even when Thinking loops. Keep the selected Working variant looping through later dialogue stages and touch recovery, defer deadline-crossing interactions or drags without losing the transition, and cancel stale transitions on state changes.

## Unreleased

### Added

- Distribute ds-h-v3 runtime assets on a separate `models` branch, with a CI-generated ZIP and SHA-256 checksum in an independent, non-latest model release. Editor projects and source artwork are excluded.
- Drag the developer debug panel independently by its title bar. Its position is
  persisted separately from the pet coordinates, survives reopening and reloads,
  and stays within the viewport when the window or panel content changes size.
- Add an explicit **Exit demo** control; closing diagnostics also cancels demo overrides and resumes the real session state.
- Support model-authored `CCGUI.Loop` and timed `CCGUI.Lyrics` on motion entries. Lyrics cycle in order, pause during interaction/render suspension, and resume with the same motion variant after a click.
- Wrap long dialogue within the viewport instead of allowing lyric lines to overflow the window.
- Right-click the pet to open or close the debug panel. The item reflects the
  current state; opening it also raises the developer master switch, since the
  panel is gated on both, and closing it leaves that switch untouched.

### Changed

- Select a local model file instead of a directory plus a manually entered path. Fill its granted parent and relative filename automatically, derive an empty name from the filename, retain editable names and explicit Save confirmation, and leave drafts unchanged on cancellation. Requires Plugin SDK 0.3.21; old saved directory grants and configured remote models remain compatible.
- Use a single model form row: Name, complete read-only path, Browse, and Save. Hide directory/relative-path inputs and spatial/motion editors; keep existing overrides intact on rename or file replacement, with advanced settings available through the configuration file. Long paths remain selectable and show their full value on hover; Escape exits an existing model's editor.

- Refresh the plugin description and both READMEs with the CC GUI / ds-h-v3 animated showcase and a full-resolution MP4 link.
- Document prebuilt Release/CI installation, model-specific work and jump mappings, spatial calibration, and configuration reload behavior. Keep unreleased sequential playback distinct from current-main behavior.
- Keep bilingual READMEs, licenses, the icon, and declared static artwork in CI and Release packages. Link promotional GIF/MP4 files and development documentation online instead of installing them; copying the complete docs tree had inflated the ZIP to 17.7 MiB.
- Match the host's switch exactly. The settings toggles mirror
  `components/base/switch` at `size="sm"`, `shape="pill"` class-for-class
  instead of approximating it with hand-rolled inline styles, so track size,
  accent gradient, inset ring, thumb gradient and travel follow host theme
  tokens. The three developer options are switches too, no longer checkboxes.

### Fixed
- Cap the default Thinking phase at 30 seconds before entering the persistent Working loop, while preserving the selected variant, interaction recovery, explicit mappings, and fallback behavior.
- Publish every vendor runtime and third-party notice as a flat Release asset, matching the local installation ZIP. Marketplace entries can now pin the complete runtime rather than installing only `main.js` and `manifest.json`; no host archive support or CDN script loading is needed.
- Preserve the exact selected local filename through Add, Save, document reload and asset URL construction; leading spaces must not redirect to a different sibling file.
- Publish the delivery correction as plugin 1.0.11 so the updated file picker is distinguishable from older installed 1.0.10 code. Document that updating the host alone does not update installed plugins.

- Ignore fully transparent drawable hit areas before choosing a clicked body part, so hidden pose variants cannot steal clicks from the visible head, arms, body or legs.
- Package the manifest icon at its declared repo-relative path. A marketplace
  install materializes the index artwork there, but a local directory install
  has no such step, so the shipped icon was unreachable and the plugin fell
  back to a letter tile. `validate` now fails when the manifest, the repo file
  and either packaging workflow disagree on that path.
- Dock against the measured opaque-pixel rectangle rather than the authored canvas or animation-growth padding, while retaining the complete animation buffer.
- Preserve signed viewport offsets through saves, unrelated updates and reloads; restore the saved anchor after model warmup and viewport resizing instead of keeping an early temporary clamp.
- Preserve cold-loaded interaction and preview requests when a stopped idle emits a late finish. Playback ownership now begins at `motionStart`, and late start promises cannot revive completed actions.
- Avoid issuing a duplicate default idle request after the runtime has already reserved its automatic idle, preventing a spurious failed-request readout after a successful interaction.
- Use only `Done` as the default completion candidate instead of trying `Jumping` first. Explicit model mappings remain unchanged.
- Request a WebGL 2 context explicitly. Pixi 6.5.10 otherwise selects WebGL 1 whenever its user-agent check reports a mobile device, which prevents Cubism 5.3 blend-mode models from rendering.
- Drop the trailing `Idle` fallback from the `thinking` / `error` / `done` / `waiting`
  motion chains. A model without those groups previously played an idle motion
  instead, hiding the missing-group case behind ordinary idle animation.
- Try the built-in default motion candidates in declaration order. The resolved
  animation map previously carried the defaults as if they were user overrides, so the
  ordered chain was shuffled and a later candidate could start first and swallow the
  state motion.
- Bind the drawable vertex and opacity accessors to their owners when covering live mesh
  deformation. They are prototype methods on the bundled runtime, so the unbound
  references threw on first use and left the model canvas hidden.
- Settle a turn whose native session ID the host rekeys mid-turn. Turn-scoped events are
  now matched by their stable `turnId` first, and the new session ID is adopted into both
  the tracked turn and the active-session reference, so the pet no longer stays stuck at
  `thinking` for the rest of the turn.
- Mirror a terminal turn that started before the current runtime existed, which happens on
  plugin hot reload, re-enable, or a replaced overlay runtime. Completion and failure were
  silently discarded, leaving the pet at `idle`; turns already settled by this runtime stay
  ignored so late events cannot revive them.

### Changed

- Re-trigger the state on every developer-mode demo button click instead of toggling
  back to the previous state. Each click starts exactly one state motion, including
  the first click that changes the demo state.
- Separate real state, demo state, current native motion, playback phase, and request phase in the developer panel. Start, finish, preview, interaction, and automatic idle events refresh the readout; candidate chains and results remain request diagnostics rather than a stale current-motion label.

## [1.0.5] - 2026-10-01

### Fixed

- Let the visible model pixels dock to all four viewport edges while keeping transparent safety padding outside the viewport.
- Apply the same visible-edge bounds to dragging, restored positions, and viewport resizing without changing the saved size.

## [1.0.4] - 2026-10-01

### Fixed

- Anchor the speech bubble to the model's visible bounds instead of the transparent canvas top.
- Move the bubble below the model when the top edge has insufficient room, and clamp its horizontal center inside the viewport.
- Recalculate bubble placement after text, model motion, mouse-follow, physics, resize, and model replacement without changing model or drag coordinates.

## [1.0.3] - 2026-09-30

### Fixed

- Cover live Cubism mesh deformation beyond the authored canvas, including motion, mouse-follow, and physics; grow the drawing buffer and repaint in the same frame.
- Compensate canvas growth against the original anchor instead of moving the model; retain expanded coverage when a pose returns to idle. Viewport limits still take precedence when space runs out.
- Resolve pointer hit probes against the current canvas geometry after expansion, and remove the mesh coverage listener on model replacement or unload.

## [1.0.2] - 2026-09-30

### Fixed

- Preserve the full authored model canvas after visible-width calibration instead of cropping to the initial pose.
- Fit the complete animation canvas against both viewport dimensions without changing the saved size preference.
- Make model ticker transitions idempotent; repeated configuration, runtime, and focus events no longer accumulate subscriptions and accelerate animation.
- Stop warmup readback after revealing the model instead of continuously sampling a frozen layout.

## [1.0.0] - 2026-09-18

### Added

- CC GUI `PluginContext` activation with persistent overlay, settings section, command, runtime hooks, plugin storage, document storage, bundle assets, and directory grants.
- Self-contained `main.js` build plus fixed vendor assets under `dist/vendor/`.
- Local model support through explicit asset-directory grants.
- Runtime, settings-helper, model, persona, and packaging regression checks.

### Changed

- Ported the original DSH Host/SSE implementation to the CC GUI SDK without changing the user-visible Live2D interaction model.
- Replaced DSH absolute paths and HTTP routes with SDK-scoped storage and assets.

### Removed

- DSH Cordis bundle patch, Host HTTP routes, SSE endpoint, and arbitrary filesystem access.
