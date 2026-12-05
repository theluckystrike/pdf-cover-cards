import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { App } from 'obsidian-test-mocks/obsidian';
import { PdfCoverView, openPdfButton, type CardState } from '../src/view';

describe('concurrent cover fills', () => {
	beforeEach(() => { vi.spyOn(HTMLImageElement.prototype, 'decode').mockResolvedValue(); });
	afterEach(() => { vi.restoreAllMocks(); });

	it('browses pages without opening the card and keeps the free slot limit', async () => {
		const app = App.createConfigured__({ files: { 'Manual.pdf': '' } });
		const cardEl = document.createElement('div');
		const choice = { path: 'Manual.pdf', page: 1, from: 'self' as const };
		const open = vi.fn();
		cardEl.addEventListener('click', open);
		cardEl.addEventListener('keydown', open);
		const card: CardState = { file: app.vault.getFileByPath('Manual.pdf')! as never, choice,
			image: null, coverEl: cardEl.createDiv(), openEl: openPdfButton(cardEl, choice, vi.fn()), slot: true, status: 'waiting', aspect: 1, pages: 0 };
		const cover = vi.fn(async (r: { page: number }) => ({ blob: new Blob(['cover']), page: r.page, pages: 2, aspect: 1 }));
		const opts = { prop: null, useLinks: true, width: 180, showProps: true, crop: 'page' as const };
		const view = Object.assign(Object.create(PdfCoverView.prototype) as PdfCoverView, {
			app, cards: [card], token: 1, urls: [], plugin: { renderer: { cover }, settings: { saveCovers: false } }, options: () => opts });
		await view.fill(card, 1, opts);
		expect(card.pageControls?.getAttribute('role')).toBe('group');
		expect(card.pageControls?.getAttribute('aria-label')).toBe('PDF page navigation');
		expect(card.pageControls?.querySelector('button')?.disabled).toBe(true);
		expect(card.pageControls?.querySelector('button')?.getAttribute('aria-label')).toBe('Previous page (page 1 of 2)');
		const next = card.pageControls!.querySelectorAll('button')[1]!;
		expect(next.getAttribute('aria-label')).toBe('Next page (page 1 of 2)');
		next.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
		next.click();
		await vi.waitFor(() => expect(card.status).toBe('drawn'));
		expect(card.choice?.page).toBe(2);
		expect(card.openEl?.textContent).toBe('Open at page 2');
		expect(card.openEl?.getAttribute('aria-label')).toBe('Open PDF at page 2');
		expect(card.coverEl.querySelectorAll('img')).toHaveLength(1);
		expect(card.pageControls?.querySelectorAll('button')[1]?.disabled).toBe(true);
		expect(open).not.toHaveBeenCalled();
		await view.changePage(card, 1);
		expect(cover).toHaveBeenCalledTimes(2);
		await view.changePage(card, -1);
		expect(card.choice?.page).toBe(1);
		card.slot = false;
		await view.changePage(card, 1);
		expect(cover).toHaveBeenCalledTimes(3);
		URL.revokeObjectURL(card.coverEl.querySelector('img')!.src);
	});

	it('waits for the image and reports a final decode failure without retrying forever', async () => {
		const app = App.createConfigured__({ files: { 'Manual.pdf': '' } });
		const card: CardState = { file: app.vault.getFileByPath('Manual.pdf')! as never,
			choice: { path: 'Manual.pdf', page: 1, from: 'self' }, image: null, coverEl: document.createElement('div'),
			slot: true, status: 'waiting', aspect: 1.414, pages: 0 };
		let reject!: (e: Error) => void;
		vi.mocked(HTMLImageElement.prototype.decode).mockReturnValue(new Promise<void>((_, no) => { reject = no; }));
		const cover = vi.fn(async () => ({ blob: new Blob(['bad']), page: 1, pages: 1, aspect: 1 }));
		const opts = { prop: null, useLinks: true, width: 180, showProps: true, crop: 'page' as const };
		const view = Object.assign(Object.create(PdfCoverView.prototype) as PdfCoverView, {
			app, cards: [card], token: 1, urls: [], plugin: { renderer: { cover }, settings: { saveCovers: false } }, options: () => opts });
		const revoke = vi.spyOn(URL, 'revokeObjectURL');
		const filling = view.fill(card, 1, opts);
		await vi.waitFor(() => expect(HTMLImageElement.prototype.decode).toHaveBeenCalled());
		expect(card.status).toBe('waiting');
		reject(new Error('bad JPEG'));
		await filling;
		expect(card.status).toBe('error');
		expect(card.coverEl.textContent).toContain('This PDF could not be read');
		expect(card.coverEl.querySelectorAll('img')).toHaveLength(0);
		expect(revoke).toHaveBeenCalledTimes(1);
		await view.fill(card, 1, opts);
		expect(cover).toHaveBeenCalledTimes(1);
	});

	it('adds one cover when the observer and fillAll await the same render', async () => {
		const app = App.createConfigured__({ files: { 'Manual.pdf': '' } });
		const coverEl = document.createElement('div');
		const card: CardState = {
			file: app.vault.getFileByPath('Manual.pdf')! as never,
			choice: { path: 'Manual.pdf', page: 1, from: 'self' },
			image: null, coverEl, slot: true, status: 'waiting', aspect: 1.414, pages: 0,
		};
		const rendered = { blob: new Blob(['cover']), page: 1, pages: 4, aspect: 1.414 };
		let finish!: (value: typeof rendered) => void;
		const pending = new Promise<typeof rendered>((resolve) => { finish = resolve; });
		const cover = vi.fn(() => pending);
		const opts = { prop: null, useLinks: true, width: 180, showProps: true, crop: 'page' as const };
		const view = Object.assign(Object.create(PdfCoverView.prototype) as PdfCoverView, {
			app, cards: [card], token: 1, urls: [], plugin: { renderer: { cover }, settings: { saveCovers: false } },
			options: () => opts,
		});
		const revoke = vi.spyOn(URL, 'revokeObjectURL');
		const observerFill = view.fill(card, 1, opts);
		const allFill = view.fillAll();
		expect(cover).toHaveBeenCalledTimes(2);
		finish(rendered);
		await Promise.all([observerFill, allFill]);
		expect(card.status).toBe('drawn');
		expect(coverEl.querySelectorAll('img')).toHaveLength(1);
		expect(revoke).toHaveBeenCalledTimes(1);
		expect(coverEl.querySelectorAll('.pdf-cover-card-pages')).toHaveLength(1);
		await view.fill(card, 1, opts);
		expect(cover).toHaveBeenCalledTimes(2);
		URL.revokeObjectURL(coverEl.querySelector('img')!.src);
	});

	it('sets the Open at page button to the drawn page when the link page is past the last page', async () => {
		const app = App.createConfigured__({ files: { 'Manual.pdf': '' } });
		const choice = { path: 'Manual.pdf', page: 99, from: 'property' as const };
		const cardEl = document.createElement('div');
		const coverEl = cardEl.createDiv();
		const open = vi.fn();
		const openEl = openPdfButton(cardEl, choice, open);
		const card: CardState = {
			file: app.vault.getFileByPath('Manual.pdf')! as never,
			choice, image: null, coverEl, openEl, slot: true, status: 'waiting', aspect: 1.414, pages: 0,
		};
		// The renderer clamps page 99 to the last page, 4.
		const cover = vi.fn(async () => ({ blob: new Blob(['cover']), page: 4, pages: 4, aspect: 1.414 }));
		const opts = { prop: null, useLinks: true, width: 180, showProps: true, crop: 'page' as const };
		const view = Object.assign(Object.create(PdfCoverView.prototype) as PdfCoverView, {
			app, cards: [card], token: 1, urls: [], plugin: { renderer: { cover }, settings: { saveCovers: false } },
			options: () => opts,
		});
		await view.fill(card, 1, opts);
		expect(openEl.textContent).toBe('Open at page 4');
		expect(openEl.getAttribute('aria-label')).toBe('Open PDF at page 4');
		openEl.click();
		expect(open).toHaveBeenCalledWith(expect.objectContaining({ path: 'Manual.pdf', page: 4 }), false);
		URL.revokeObjectURL(coverEl.querySelector('img')!.src);
	});

	it('turns pages with ArrowRight and ArrowLeft on a focused multi-page card and sets card ARIA attributes', async () => {
		const app = App.createConfigured__({ files: { 'Manual.pdf': '' } });
		const file = app.vault.getFileByPath('Manual.pdf')!;
		const grid = document.createElement('div');
		const changePage = vi.fn(async () => {});
		const view = Object.assign(Object.create(PdfCoverView.prototype) as PdfCoverView, {
			app,
			config: { getDisplayName: (p: string) => p },
			changePage,
		});
		const state = (view as unknown as {
			card: (g: HTMLElement, e: { file: unknown; getValue: () => null }, c: { path: string; page: number; from: 'self' }, img: null, s: 'waiting', o: never[]) => CardState;
		}).card(grid, { file, getValue: () => null }, { path: 'Manual.pdf', page: 1, from: 'self' }, null, 'waiting', []);
		state.pages = 3;
		const cardEl = grid.querySelector<HTMLElement>('.pdf-cover-card')!;
		expect(cardEl.getAttribute('role')).toBe('article');
		expect(cardEl.getAttribute('aria-label')).toBe('Manual.pdf');

		const right = new KeyboardEvent('keydown', { key: 'ArrowRight', cancelable: true });
		cardEl.dispatchEvent(right);
		expect(right.defaultPrevented).toBe(true);
		expect(changePage).toHaveBeenCalledWith(state, 1);

		const left = new KeyboardEvent('keydown', { key: 'ArrowLeft', cancelable: true });
		cardEl.dispatchEvent(left);
		expect(left.defaultPrevented).toBe(true);
		expect(changePage).toHaveBeenCalledWith(state, -1);

		state.choice!.page = 2;
		const end = new KeyboardEvent('keydown', { key: 'End', cancelable: true });
		cardEl.dispatchEvent(end);
		expect(end.defaultPrevented).toBe(true);
		expect(changePage).toHaveBeenCalledWith(state, 1);

		const home = new KeyboardEvent('keydown', { key: 'Home', cancelable: true });
		cardEl.dispatchEvent(home);
		expect(home.defaultPrevented).toBe(true);
		expect(changePage).toHaveBeenCalledWith(state, -1);
	});
});
