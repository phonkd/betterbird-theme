# Betterbird theme polish plan

## Goal

Keep the current three-pane layout and rounded message cards. Make the window feel closer to Apple Mail: quiet chrome, clear folder items, and search available on demand.

## Next pass

1. **Search and top bar:** Check what Ctrl+K focuses in Betterbird 153. Keep the search control in the UI so the shortcut can focus it. Collapse the unified toolbar while idle, reveal it when search has focus, and let Escape or moving focus away collapse it. If focus alone cannot reopen the bar reliably, use a small dedicated search affordance in the tab strip instead. Do not use `display: none` on a control that must receive keyboard focus.
2. **Tabs and window dragging:** With the unified toolbar collapsed, verify tabs remain reachable and the empty tab-strip area still drags the window. Keep system window controls reachable through the desktop/window manager even if Betterbird's built-in controls are hidden.
3. **Folder hierarchy:** Keep the account row and expand arrow visible so collapsed folders cannot disappear. Make it a quiet section label; align Inbox, Drafts, and the other folder cards with the sidebar edge. Check both expanded and collapsed states, plus Local Folders.
4. **Visual pass:** Compare the whole window in dark and light themes at normal and narrow widths. Tune spacing, radii, borders, typography, selected/hover states, and focus indicators together rather than making isolated tweaks.
5. **Design reference:** Review the previously linked `dickwu/apple-design-skill` before the visual pass. Install it only if its guidance adds concrete value to this CSS theme; use Apple Mail screenshots as the visual reference and Betterbird's actual markup as the implementation source.
6. **Verification:** Copy the final CSS to the active Flatpak profile, restart Betterbird, and check Ctrl+K, Escape, keyboard tab navigation, right-click menus, folder expansion, compose, and a selected message. Keep a reversible copy of the last working CSS until the new view is confirmed.

## Current files

- `userChrome.css`: source of the profile theme.
- `user.js`: layout and three-row Cards View preferences.
- `README.md`: install/restart notes.

Do not install Owl or add systemd services; the user handles Owl.
