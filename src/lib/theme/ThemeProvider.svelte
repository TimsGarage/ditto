<script>
	import { untrack } from 'svelte';
	import { setThemeContext } from './theme.svelte.js';

	/**
	 * @typedef {import('./theme.svelte.js').ThemeMode} ThemeMode
	 */

	/**
	 * @type {{
	 *   defaultTheme?: ThemeMode,
	 *   theme?: ThemeMode,
	 *   storageKey?: string,
	 *   scoped?: boolean,
	 *   children: import('svelte').Snippet
	 * }}
	 */
	let {
		defaultTheme = 'system',
		theme = undefined,
		storageKey = 'ui-theme',
		scoped = false,
		children
	} = $props();

	const themeState = setThemeContext(untrack(() => theme ?? defaultTheme));
	let hydrated = $state(false);

	// 1. Sync controlled `theme` prop if passed from parent
	$effect(() => {
		if (theme !== undefined) {
			themeState.setTheme(theme);
		}
	});

	// 2. Listen to OS dark mode changes and restore saved preference on mount
	$effect(() => {
		const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
		themeState.systemPrefersDark = mediaQuery.matches;

		if (!scoped && theme === undefined) {
			try {
				const saved = localStorage.getItem(storageKey);
				if (saved) {
					themeState.setTheme(saved);
				}
			} catch {
				// Ignore storage errors in restricted browser contexts
			}
		}

		hydrated = true;

		/** @param {MediaQueryListEvent} event */
		const handleMediaChange = (event) => {
			themeState.systemPrefersDark = event.matches;
		};

		mediaQuery.addEventListener('change', handleMediaChange);
		return () => mediaQuery.removeEventListener('change', handleMediaChange);
	});

	// 3. Persist selection and apply `data-theme` to <html> for global providers
	$effect(() => {
		if (!hydrated || scoped) return;

		const currentMode = themeState.mode;
		const resolvedTheme = themeState.resolved;

		document.documentElement.dataset.theme = resolvedTheme;

		if (theme === undefined) {
			try {
				localStorage.setItem(storageKey, currentMode);
			} catch {
				// Ignore storage errors
			}
		}
	});
</script>

{#if scoped}
	<div data-ui-root data-theme={themeState.resolved} class="ui-theme-scope">
		{@render children()}
	</div>
{:else}
	{@render children()}
{/if}

<style>
	.ui-theme-scope {
		display: contents;
	}
</style>
