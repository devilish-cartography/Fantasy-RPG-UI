/**
 * Fantasy RPG UI: V14 remaster.
 * Original module by Mouse0270 (MIT). Remastered for Foundry V13/V14 without lib-themer:
 * the theme options are ordinary Foundry settings, applied as CSS variables on <html>
 * and as classes on <body>. All styling lives in styles/module.css.
 */
const ID = "fantasy-rpg-ui";

const TITLES = {
	"iron": "Iron",
	"ribbon-black": "Ribbon: Black", "ribbon-blue": "Ribbon: Blue", "ribbon-brown": "Ribbon: Brown",
	"ribbon-green": "Ribbon: Green", "ribbon-green-dark": "Ribbon: Dark Green", "ribbon-navy": "Ribbon: Navy",
	"ribbon-navy-purple": "Ribbon: Navy Purple", "ribbon-orange": "Ribbon: Orange", "ribbon-pink": "Ribbon: Pink",
	"ribbon-purple": "Ribbon: Purple", "ribbon-red": "Ribbon: Red", "ribbon-sky-blue": "Ribbon: Sky Blue",
	"ribbon-yellow": "Ribbon: Yellow", "ribbon-yellow-green": "Ribbon: Yellow Green"
};
const FRAMES = { "stone": "Stone", "wood": "Wood", "wood-alt": "Wood (alternate)", "board": "Board" };
const PAGES = {
	"parchment": "Parchment", "parchment-with-nails": "Parchment with Nails", "old-fabric": "Old Fabric",
	"parchment-black": "Parchment: Black", "parchment-blue": "Parchment: Blue", "parchment-dark-green": "Parchment: Dark Green",
	"parchment-green": "Parchment: Green", "parchment-navy": "Parchment: Navy", "parchment-navy-purple": "Parchment: Navy Purple",
	"parchment-orange": "Parchment: Orange", "parchment-pink": "Parchment: Pink", "parchment-purple": "Parchment: Purple",
	"parchment-red": "Parchment: Red", "parchment-sky-blue": "Parchment: Sky Blue", "parchment-yellow": "Parchment: Yellow",
	"parchment-yellow-green": "Parchment: Yellow Green"
};
/** Parchments dark enough that text on them must be light. */
const DARK_PAGES = new Set(["parchment-black", "parchment-navy", "parchment-navy-purple", "parchment-dark-green", "parchment-purple"]);

/** Parts of the screen the theme can style, each with its own on/off setting. */
const AREAS = {
	windows: ["Windows and dialogs", "Stone frames, parchment pages and title plates on windows, sheets and dialogs."],
	sidebar: ["Sidebar", "The sidebar tabs and the directory lists (actors, items, journals, compendiums…)."],
	chat: ["Chat messages", "Chat messages on parchment cards."],
	hotbar: ["Macro hotbar", "Carved slots for the macro bar."],
	controls: ["Scene controls", "Carved buttons for the tool column on the left."],
	players: ["Players list", "The players list in the bottom left."],
	navigation: ["Scene navigation", "Wooden tabs for the scene bar at the top."],
	modules: ["Other modules' panels", "Panels other modules add to the screen, such as Visual Active Effects."]
};

/** Windows the theme never frames: frameless HUDs and modules that draw their own look. */
const ALWAYS_SKIP = [
	"tokenbar", "bg3-hud", "bg3-hotbar", "taskbar", "epic-rolls", "dice-so-nice-config", "simple-quest-app-v2"
];

function setting(key) { return game.settings.get(ID, key); }

function register() {
	game.settings.register(ID, "enabled", {
		name: "Use Fantasy RPG UI on this computer",
		hint: "Turn the theme off for just this browser, without affecting anyone else.",
		scope: "client", config: true, type: Boolean, default: true, onChange: apply
	});
	for (const [key, [name, hint]] of Object.entries(AREAS)) {
		game.settings.register(ID, `area-${key}`, {
			name: `Theme: ${name}`, hint, scope: "world", config: true, type: Boolean, default: true, onChange: apply
		});
	}
	const choice = (key, name, hint, choices, def) => game.settings.register(ID, key, {
		name, hint, scope: "world", config: true, type: String, choices, default: def, onChange: apply
	});
	choice("window-title", "Window title plate", "The plate behind window titles.", TITLES, "iron");
	choice("window-frame", "Window frame", "The material around the edge of windows.", FRAMES, "stone");
	choice("window-page", "Window page", "The page that window contents sit on.", PAGES, "parchment");
	choice("journal-title", "Journal title plate", "The plate behind journal titles.", TITLES, "ribbon-purple");
	choice("sidebar-frame", "Sidebar frame", "The material behind the sidebar.", FRAMES, "stone");
	choice("chat-page", "Chat message", "The parchment for ordinary chat messages.", PAGES, "parchment");
	choice("chat-whisper", "Whispered chat message", "The parchment for whispers.", PAGES, "parchment-sky-blue");
	choice("chat-blind", "Blind or GM-only chat message", "The parchment for blind rolls and GM-only messages.", PAGES, "parchment-red");
	game.settings.register(ID, "skip-windows", {
		name: "Windows to leave unstyled",
		hint: "Advanced. Comma-separated ids or classes of windows the theme should not frame, for example: my-module-app, some-window-id",
		scope: "world", config: true, type: String, default: "", onChange: apply
	});
}

/** Push the settings onto the page: CSS variables on <html>, area classes on <body>. */
function apply() {
	const root = document.documentElement.style;
	const on = setting("enabled");
	const body = document.body.classList;
	body.toggle("frpg", on);
	for (const key of Object.keys(AREAS)) body.toggle(`frpg-${key}`, on && setting(`area-${key}`));

	const title = v => `var(--rpg-ui-title-${v})`;
	const board = v => `var(--rpg-ui-background-${v})`;
	root.setProperty("--frpg-title", title(setting("window-title")));
	root.setProperty("--frpg-journal-title", title(setting("journal-title")));
	root.setProperty("--frpg-frame", board(setting("window-frame")));
	root.setProperty("--frpg-page", board(setting("window-page")));
	root.setProperty("--frpg-sidebar-frame", board(setting("sidebar-frame")));
	for (const [key, cls] of [["chat-page", "chat"], ["chat-whisper", "whisper"], ["chat-blind", "blind"]]) {
		const v = setting(key);
		root.setProperty(`--frpg-${cls}-page`, board(v));
		body.toggle(`frpg-${cls}-dark`, DARK_PAGES.has(v));
	}
	body.toggle("frpg-page-dark", DARK_PAGES.has(setting("window-page")));
	for (const app of foundry.applications.instances.values()) mark(app);
	for (const app of Object.values(ui.windows ?? {})) mark(app);
	markAllMessages();
}

function skipList() {
	return ALWAYS_SKIP.concat(setting("skip-windows").split(",").map(s => s.trim()).filter(Boolean));
}

/**
 * Tag each framed window the theme should style with .frpg-window, and switch it to Foundry's
 * light colour scheme so text reads dark-on-parchment (unless the chosen page is a dark one).
 */
function mark(app) {
	const el = app?.element instanceof HTMLElement ? app.element : app?.element?.[0];
	if (!(el instanceof HTMLElement)) return;
	const framed = !!el.querySelector(":scope > .window-header");
	const skipped = skipList().some(s => el.id === s || el.id.startsWith(`${s}-`) || el.classList.contains(s));
	const style = framed && !skipped && document.body.classList.contains("frpg-windows");
	if (style && !el.classList.contains("frpg-window")) {
		el.classList.add("frpg-window");
		el.dataset.frpgTheme = el.classList.contains("theme-dark") ? "dark" : el.classList.contains("theme-light") ? "light" : "none";
	}
	if (!style && el.classList.contains("frpg-window")) {
		el.classList.remove("frpg-window");
		restoreTheme(el);
		return;
	}
	if (!style) return;
	const dark = document.body.classList.contains("frpg-page-dark");
	el.classList.add("themed");
	el.classList.toggle("theme-light", !dark);
	el.classList.toggle("theme-dark", dark);
	if (el.classList.contains("monks-enhanced-journal")) watchInnerTheme(el);
}

/**
 * Monk's Enhanced Journal gives its page area its own dark colour scheme and redraws it on
 * its own schedule, so keep that area matched to the parchment while the window is styled.
 */
const watched = new WeakSet();
function watchInnerTheme(el) {
	const fix = () => {
		if (!el.classList.contains("frpg-window")) return;
		const dark = document.body.classList.contains("frpg-page-dark");
		for (const inner of el.querySelectorAll(".enhanced-journal-body > .content.themed")) {
			if (inner.classList.contains("theme-light") === !dark && inner.classList.contains("theme-dark") === dark) continue;
			inner.classList.toggle("theme-light", !dark);
			inner.classList.toggle("theme-dark", dark);
		}
	};
	fix();
	if (watched.has(el)) return;
	watched.add(el);
	new MutationObserver(fix).observe(el, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] });
}

function restoreTheme(el) {
	const was = el.dataset.frpgTheme;
	el.classList.remove("theme-light", "theme-dark");
	if (was === "dark") el.classList.add("theme-dark");
	else if (was === "light") el.classList.add("theme-light");
	else el.classList.remove("themed");
	delete el.dataset.frpgTheme;
}

/**
 * Chat messages: tag each with .frpg-message and give it Foundry's light (or, on a dark
 * parchment, dark) colour scheme so system chat cards read correctly on the parchment.
 */
function markMessage(li) {
	if (!(li instanceof HTMLElement) || !li.classList.contains("chat-message")) return;
	const on = document.body.classList.contains("frpg-chat");
	if (!on) {
		if (li.classList.contains("frpg-message")) {
			li.classList.remove("frpg-message", "frpg-dark", "themed", "theme-light", "theme-dark");
		}
		return;
	}
	const kind = li.classList.contains("blind") || li.dataset.messageMode === "gm" ? "blind"
		: li.classList.contains("whisper") ? "whisper" : "chat";
	const dark = document.body.classList.contains(`frpg-${kind}-dark`);
	li.classList.add("frpg-message", "themed");
	li.classList.toggle("frpg-dark", dark);
	li.classList.toggle("theme-light", !dark);
	li.classList.toggle("theme-dark", dark);
}
function markAllMessages() {
	document.querySelectorAll(".chat-message").forEach(markMessage);
}

Hooks.once("init", register);
Hooks.on("renderChatMessageHTML", (message, html) => markMessage(html));
Hooks.on("renderChatLog", () => markAllMessages());
Hooks.once("ready", () => markAllMessages());
Hooks.once("setup", apply);
Hooks.once("ready", apply);
Hooks.on("renderApplicationV2", app => mark(app));
Hooks.on("renderApplication", app => mark(app)); // older (V1) windows that some modules still use

/** Small API for other modules and macros. */
Hooks.once("ready", () => {
	game.modules.get(ID).api = { apply, mark };
});
