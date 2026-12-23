# Fantasy RPG UI (V14 remaster)

Gives Foundry Virtual Tabletop's interface a classic fantasy RPG look: stone and wood frames, parchment pages, ribbon and iron title plates, and carved buttons.

This is a continuation of [Fantasy RPG UI by Mouse0270](https://github.com/mouse0270/fantasy-rpg-ui), rebuilt for **Foundry V13 and V14**. The original stopped at V10, and Foundry V13 rebuilt its whole interface, so the styling has been rewritten from scratch around the original art and look. All credit for the original design goes to Mouse0270.

## Install

In Foundry: **Add-on Modules → Install Module**, paste this manifest URL into the box at the bottom, and click **Install**:

```
https://github.com/devilish-cartography/Fantasy-RPG-UI/releases/latest/download/module.json
```

If you already have Mouse0270's Fantasy RPG UI installed, this installs over it as an update (same module id).

**lib-themer and libWrapper are no longer needed.** You can turn them off if nothing else uses them.

## What it styles

Each area can be switched on or off in **Game Settings → Configure Settings → Fantasy RPG UI**:

- **Windows and dialogs:** a stone frame, parchment page and title plate on every framed window, including other modules' windows. Footer and dialog buttons become carved boards.
- **Journals:** the page list on a wooden board, the page on parchment, and a ribbon title plate.
- **Sidebar:** a stone frame, carved tab buttons, and wooden folder headers in the directories.
- **Chat:** messages on parchment cards, with separate parchments for whispers and blind or GM-only messages, and a parchment chat box.
- **Macro hotbar, scene controls, players list and scene tabs:** carved slots, buttons and wooden tabs.
- **Other modules' panels:** Visual Active Effects' icons get carved frames and its hover details sit on parchment; Monk's TokenBar gets the stone frame and carved buttons.
- **Menus:** window "…" menus and right-click menus sit on parchment.

## Settings

All of these are world settings, set by the GM, except the first.

- **Use Fantasy RPG UI on this computer** (per player): turns the theme off for just that browser.
- **Theme: …**: turns each area on or off.
- **Window title plate** (iron or 14 ribbon colours), **window frame** (stone, wood or board) and **window page** (16 parchments), plus a separate **journal title plate**.
- **Sidebar frame**, and the parchments for **chat**, **whispers** and **blind** messages.
- **Windows to leave unstyled:** a comma-separated list of window ids or classes, for a module whose windows clash with the frame.

Windows from these modules are always left with their own look: Monk's TokenBar, the BG3 Inspired HUD bar (its settings windows are themed), Taskbar, Epic Rolls and Simple Quest (which has its own themes; its "Classic Fantasy" theme pairs well).

**Monk's Enhanced Journal** is themed to match plain journals: wooden boards for the tab bar, navigation and journal list, and the page on parchment.

## Licences

- **Code:** MIT, see [LICENSE](LICENSE). Original code © Mouse0270.
- **Art:** the images in the `_private` folder are licensed from [GameDev Market](https://www.gamedevmarket.net/) (artist: [Blackhammer](https://www.gamedevmarket.net/member/blackhammer/)) and are **not** covered by the MIT licence. They are packaged with and provided for use in Fantasy RPG UI only, and may not be redistributed or used outside of Foundry Virtual Tabletop. See `_private/LICENSE` in the module download. The art is included only in the release download, not in this repository.

## Reporting problems

Open an [issue](https://github.com/devilish-cartography/Fantasy-RPG-UI/issues). Please include the module that owns the window, and a screenshot.
