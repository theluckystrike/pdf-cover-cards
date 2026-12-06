import { describe, expect, it, vi } from 'vitest';
import { App } from 'obsidian-test-mocks/obsidian';
import { formatViewPdfLinks, pdfPageLink } from '../src/cover';
import PdfCoverCardsPlugin from '../src/main';
import { copyPdfLink, copyPdfLinkButton, openPdfButton, PdfCoverView, type CardState } from '../src/view';
import manifest from '../manifest.json';

describe('pdfPageLink and formatViewPdfLinks', () => {
	it('formats a wikilink with the current page and clamps invalid pages to 1', () => {
		expect(pdfPageLink({ path: 'Papers/Mosses.pdf', page: 4 })).toBe('[[Papers/Mosses.pdf#page=4]]');
		expect(pdfPageLink({ path: 'Books/C# in Depth.pdf', page: 1 })).toBe('[[Books/C# in Depth.pdf#page=1]]');
		expect(pdfPageLink({ path: 'Manual.pdf', page: 0 })).toBe('[[Manual.pdf#page=1]]');
		expect(pdfPageLink({ path: 'Manual.pdf', page: -3 })).toBe('[[Manual.pdf#page=1]]');
		expect(pdfPageLink({ path: 'Manual.pdf', page: 2.5 })).toBe('[[Manual.pdf#page=1]]');
		expect(pdfPageLink({ path: 'Manual.pdf', page: Number.NaN })).toBe('[[Manual.pdf#page=1]]');
	});

	it('formats a Markdown bullet list for all PDF cards in a view', () => {
		expect(formatViewPdfLinks([])).toBe('');
		expect(formatViewPdfLinks([{ path: 'A.pdf', page: 2 }])).toBe('- [[A.pdf#page=2]]');
		expect(
			formatViewPdfLinks([
				{ path: 'A.pdf', page: 2 },
				{ path: 'Folder/B.pdf', page: 7 },
			]),
		).toBe('- [[A.pdf#page=2]]\n- [[Folder/B.pdf#page=7]]');
	});
});

describe('copyPdfLink and copyPdfLinkButton', () => {
	it('copies the wikilink via the writer and returns false on clipboard error', async () => {
		const writeText = vi.fn(async () => {});
		expect(await copyPdfLink({ path: 'Manual.pdf', page: 5, from: 'property' }, writeText)).toBe(true);
		expect(writeText).toHaveBeenCalledWith('[[Manual.pdf#page=5]]');

		const failing = vi.fn(async () => {
			throw new Error('denied');
		});
		expect(await copyPdfLink({ path: 'Manual.pdf', page: 5, from: 'property' }, failing)).toBe(false);
	});

	it('renders an accessible button that stops click and Enter propagation', () => {
		const card = document.createElement('div');
		const onCard = vi.fn();
		card.addEventListener('click', onCard);
		card.addEventListener('keydown', onCard);
		const onCopy = vi.fn();
		const choice = { path: 'Report.pdf', page: 3, from: 'link' as const };
		const button = copyPdfLinkButton(card, choice, onCopy);

		expect(button.textContent).toBe('Copy link');
		expect(button.getAttribute('type')).toBe('button');
		expect(button.getAttribute('aria-label')).toBe('Copy link to page 3');

		button.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
		button.dispatchEvent(new MouseEvent('click', { bubbles: true }));
		expect(onCard).not.toHaveBeenCalled();
		expect(onCopy).toHaveBeenCalledTimes(1);
		expect(onCopy).toHaveBeenCalledWith(choice);

		button.dispatchEvent(new KeyboardEvent('keydown', { key: 'p', ctrlKey: true, bubbles: true }));
		expect(onCard).toHaveBeenCalledTimes(1);
	});
});

describe('copy link updates on page turn', () => {
	it('updates copy button aria-label when changing pages', async () => {
		const app = App.createConfigured__({ files: { 'Manual.pdf': '' } });
		const cover = vi.fn(async ({ page }: { page: number }) => ({
			blob: new Blob(['ok'], { type: 'image/jpeg' }),
			aspect: 1.4,
			pages: 3,
			page,
		}));
		const plugin = { renderer: { cover }, settings: { saveCovers: false }, views: new Set() };
		const container = document.body.createDiv();
		const view = new PdfCoverView({ app } as never, container, plugin as never);
		view.app = app as never;
		view.config = { get: () => undefined, getAsPropertyId: () => null, getOrder: () => [], name: 'Shelf' } as never;

		const origCreate = URL.createObjectURL;
		const origRevoke = URL.revokeObjectURL;
		const origDecode = HTMLImageElement.prototype.decode;
		URL.createObjectURL = () => 'blob:mock';
		URL.revokeObjectURL = () => {};
		HTMLImageElement.prototype.decode = () => Promise.resolve();
		try {
			const cardEl = container.createDiv();
			const bodyEl = cardEl.createDiv();
			const choice = { path: 'Manual.pdf', page: 1, from: 'self' as const };
			const card: CardState = {
				file: app.vault.getFileByPath('Manual.pdf')! as never,
				choice,
				image: null,
				coverEl: cardEl.createDiv(),
				bodyEl,
				openEl: openPdfButton(bodyEl, choice, vi.fn()),
				copyEl: copyPdfLinkButton(bodyEl, choice, vi.fn()),
				slot: true,
				status: 'waiting',
				aspect: 1.4,
				pages: 0,
			};
			view.cards = [card];
			await view.fill(card, 0, view.options());
			expect(card.copyEl?.getAttribute('aria-label')).toBe('Copy link to page 1');

			await view.changePage(card, 1);
			expect(card.choice?.page).toBe(2);
			expect(card.copyEl?.getAttribute('aria-label')).toBe('Copy link to page 2');
		} finally {
			URL.createObjectURL = origCreate;
			URL.revokeObjectURL = origRevoke;
			HTMLImageElement.prototype.decode = origDecode;
			container.remove();
		}
	});
});

describe('copyViewPdfLinks plugin command', () => {
	it('copies all PDF page links and skips cards without a PDF', async () => {
		const app = App.createConfigured__({ files: { 'notes/a.md': '' } });
		const plugin = new PdfCoverCardsPlugin(app as never, manifest as never);
		const writeText = vi.fn(async () => {});
		const view = {
			cards: [
				{ choice: { path: 'Books/A.pdf', page: 3, from: 'property' } },
				{ choice: null },
				{ choice: { path: 'Books/B.pdf', page: 1, from: 'self' } },
			],
		};

		expect(await plugin.copyViewPdfLinks(view as never, writeText)).toBe(2);
		expect(writeText).toHaveBeenCalledWith('- [[Books/A.pdf#page=3]]\n- [[Books/B.pdf#page=1]]');

		const emptyView = { cards: [{ choice: null }] };
		expect(await plugin.copyViewPdfLinks(emptyView as never, writeText)).toBe(0);
		expect(writeText).toHaveBeenCalledTimes(1);

		const failing = vi.fn(async () => {
			throw new Error('no clipboard');
		});
		expect(await plugin.copyViewPdfLinks(view as never, failing)).toBe(0);
	});
});
