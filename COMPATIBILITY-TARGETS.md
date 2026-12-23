# Compatibility targets for the V14 update

Taken from the user's game (22 Dec 2026): **Foundry 14.371, dnd5e 6.1.2, hosted on The Forge.**
The user wants compatibility with modules that touch Foundry's UI, whether they're turned on or off.
"(off)" = installed but turned off. Status column is filled in as work proceeds.

## Already had support in the original theme (needs redoing for V14)
| Module | id | What it touches |
|---|---|---|
| Monk's Enhanced Journal | monks-enhanced-journal | Journal windows, its own sidebar |
| Monk's Scene Navigation | monks-scene-navigation | Scene navigation bar / Scenes sidebar |
| Taskbar | foundry-taskbar | Bottom taskbar, minimised windows |
| SmallTime (off) | smalltime | Floating time widget |

## Replace or restyle Foundry's main UI pieces (highest priority)
| Module | id | What it touches |
|---|---|---|
| BG3 Inspired HUD (off) | bg3-inspired-hotbar | Replaces the hotbar |
| Party HUD (off) | party-monitor-dock | Docked party panel |
| Compact Scene Navigation (off) | compact-scene-navigation | Scene navigation bar |
| Mini Scene Navigation (off) | mini-scene-navigation | Scene navigation bar |
| Monk's TokenBar | monks-tokenbar | Floating token bar, roll request windows, chat cards |
| Monk's Little Details | monks-little-details | Many small UI tweaks (sidebar, combat, windows) |
| Monk's Combat Details | monks-combat-details | Combat tracker |
| Monk's Common Display | monks-common-display | Display toolbar, player view |
| Combat Booster | combatbooster | Combat tracker, recent-actions panel |
| Action Initiative V2 | action-initiative | Combat tracker (user's own module) |
| Library: DF Module Buttons | lib-df-buttons | Extra column of scene-control buttons |
| Lib: DFreds UI Extender | lib-dfreds-ui-extender | Adds buttons/panels to the UI |
| Visual Active Effects | visual-active-effects | Effects panel, top right |
| Raise My Hand | raise-my-hand | Players list (hand icon), notifications |
| Dice Tray | dice-calculator | Dice tray under the chat box |
| Polyglot | polyglot | Language picker in chat, chat messages |
| Autocomplete Mentions (off) | autocomplete-mentions | Pop-up list in chat input |
| Quick Insert (off) | quick-insert | Search pop-up |
| Bossbar (off) | bossbar | Health bar across the top |
| Hurry Up! Combat Timer (off) | hurry-up | Timer window |
| Break Time | breaktime | Break window |
| Epic Rolls | epic-rolls-5e | Full-screen roll overlay |
| Paper Doll | fvtt-paper-doll-ui | Equipment UI on sheets |
| PopOut! (off) | popout | Windows popped into separate browser windows |
| Simple Timekeeping & Calendar (off) | simple-timekeeping | Clock / calendar widget |
| Plutonium | plutonium | Sidebar buttons, many windows |
| The Forge / More Awesomeness | forge-vtt, forge-vtt-optional | Sidebar and settings buttons |

## Chat cards and messages
| Module | id |
|---|---|
| Midi QOL (user does not use it: skip) | midi-qol |
| Dice So Nice! | dice-so-nice |
| Monk's TokenBar (roll cards) | monks-tokenbar |
| Item Piles (trade messages) | item-piles |
| Better Roll Tables | better-rolltables |
| Gambit's Premades / Identification Inhibitor | gambits-premades, gambitsIdentificationInhibitor |
| Cauldron of Plentiful Resources (off) | chris-premades |
| Downtime (Dnd5e) | downtime-dnd5e |
| RPG Damage Numbers (canvas only, probably nothing to do) | damage-numbers |

## Mainly windows/dialogs (covered by general window styling; spot-check)
item-piles, simple-quest, resources-n-reputation, obsidian-bridge, crunch-my-party, echoes-of-ethos, find-the-culprit, quick-module-enable, theripper-premium-hub, multi-token-edit, token-mold, tokenizer-2, vtta-tokenizer (off), ddb-importer (off), dfreds-convenient-effects (off), mastercrafted (off), gatherer (off), potion-crafting-and-gathering (off), harvester (off), skill-tree (off), permission_viewer (off), monks-shops (off), puzzle-locks (off), sequencer, autoanimations, fxmaster, the-sound-of-silence, media-optimizer, potato-or-not, tagger, terrainmapper, easy-regions, enhanced-region-behavior, region-active-effects, auraeffects, light-switch, torch, advanced-drawing-tools, df-curvy-walls, monks-active-tiles, monks-wall-enhancement, gm-vision (off), tides-of-battle, thesian-coin-conversion

## No UI of their own worth styling
acelib, ATL, agnostic-light, levelsautocover, automated-conditions-5e, dae, dnd5e-animations, levels-layer-effects, dice-soup, JB2A_DnD5e, lib-dfreds-migrations, lib-wrapper, socketlib, psfx, routinglib, hover-distance, smarttarget, multistatus, tokenflip, tile-scroll, vision-5e, levelsvolumetrictemplates, gambitsTemplatePreviewer, ripper-system-abstraction, colorsettings (off), _CodeMirror (off), and the off-by-default content packs.

## Dropped
- **lib-themer**: verified only to V11, abandoned in 2023. The V14 version moves its options into the module's own settings and no longer requires it.

## Checked for 2.0.4 (turned on in the test world, 22 Dec 2026)
- **BG3 Inspired HUD (now on in the user's game)**: the HUD (`#bg3-hotbar`) hides Foundry's hotbar and has no window frame, so the theme doesn't touch it. Its settings windows and dialogs carry the class `bg3-dialog`; they're now themed, with its `--bg3-text*` colours darkened on parchment.
- **Fine as is**: bossbar, party-monitor-dock, hurry-up, simple-timekeeping, quick-insert (keeps its own dark pop-up), autocomplete-mentions, dfreds-convenient-effects (sidebar tab), permission_viewer, gm-vision, compact-scene-navigation, mini-scene-navigation, mastercrafted, gatherer, potion-crafting-and-gathering, skill-tree, hexplorer, aedifs-tactical-grid, vtta-tokenizer, ddb-importer, monks-shops, puzzle-locks, monks-combat-marker, follow-me-if-you-can, popout, dfreds-droppables (all loaded without problems; windows framed and readable).
- **Not checked**: harvester (needs the `requestor` library, which isn't installed) and chris-premades (needs Midi QOL, which the user doesn't use). SmallTime didn't show its widget in V14.
