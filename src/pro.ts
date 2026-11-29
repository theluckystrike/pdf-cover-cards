// Pro through GitHub Sponsors (packages/license, github.ts). product.yaml pro: holds the same values; fx check compares them.
// Every Pro check in the plugin calls isPro(); views redraw through onProChange(). main.ts binds the manager in onload.
import type { SponsorsConfig, SponsorsManager } from './license/index';
import { proNoticeKind, showProNotice } from './license/github-obsidian';

export const PRO_PLUGIN_ID = 'pdf-cover-cards';

/** Measured upgrade link routed through notemods.com/pro/go with plugin id and surface tag. */
export function proGoUrl(surface: string): string {
	const s = surface.toLowerCase().replace(/[^a-z0-9_-]/g, '-').slice(0, 32) || 'plugin';
	return `https://notemods.com/pro/go?p=${PRO_PLUGIN_ID}&s=${s}`;
}

export const SPONSORS: SponsorsConfig = {
	// Public client id of the seller's OAuth App (device flow on, no client secret anywhere).
	clientId: 'Ov23lic5UPGPZqhBlBGg',
	sponsorLogin: 'theluckystrike',
	minMonthlyUsd: 5,
	oneTimeUsd: 15,
	// 0 = a one-time sponsorship turns Pro on for life.
	oneTimeMonths: 0,
	// Read-only profile access: the sponsorship tier fields need it. No repository or write access.
	scope: 'read:user',
};

export const PRO_UI = {
	proSummary: 'Pro draws PDF covers on every card (the free version draws the first 30), crops covers to the top of the page or image, saves drawn covers so large bases open fast, and exports PNG contact sheets, split for large views.',
	priceText: 'Sponsor $5 a month, or $15 once. When you have paid $15 in total, Pro stays on.',
};

/** Free tier: the number of cards in one view that get a drawn cover. */
export const FREE_MAX_COVERS = 30;

type Listener = () => void;

let manager: SponsorsManager | null = null;
let unbind: (() => void) | null = null;
const listeners = new Set<Listener>();

/** True when Pro features are on. From the cached GitHub Sponsors answer; never sends a request. */
export function isPro(): boolean {
	return manager?.isPro() ?? false;
}

/** Calls cb each time the Pro state may have changed. Returns a function that removes the listener. */
export function onProChange(cb: Listener): () => void {
	listeners.add(cb);
	return () => {
		listeners.delete(cb);
	};
}

/** Connects the facade to the plugin's GitHub Sponsors manager. */
export function bindPro(pro: SponsorsManager): void {
	unbind?.();
	manager = pro;
	unbind = pro.onChange(() => {
		for (const cb of [...listeners]) cb();
	});
}

/** Disconnects the manager and removes all listeners (plugin unload). */
export function resetPro(): void {
	unbind?.();
	unbind = null;
	manager = null;
	listeners.clear();
}

/** True when the user is on the free tier and not waiting on a sponsorship recheck. */
export function canPitchPro(): boolean {
	if (isPro()) return false;
	return !manager || proNoticeKind(manager) === 'pitch';
}

/** Shows the shared Pro notice: the lead, then the next step for this user. A free user gets a Sponsor button and a /pro/go link. */
export function proNotice(lead: string, surface = 'notice'): void {
	const notice = showProNotice(manager, lead);
	const host = (notice as Partial<{ messageEl: HTMLElement }> | null)?.messageEl;
	if (!host || !canPitchPro()) return;
	host.createDiv({ cls: 'pcc-pro-notice-go' }).createEl('a', {
		cls: 'pcc-pro-go',
		text: 'See Pro options',
		attr: { href: proGoUrl(surface), target: '_blank', rel: 'noopener' },
	});
}
