<script>
	import ThemeProvider from '../src/lib/theme/ThemeProvider.svelte';

	/**
	 * @type {{
	 *   theme?: string,
	 *   children?: import('svelte').Snippet
	 * }}
	 */
	let { theme = 'system', children } = $props();

	// Ensure the iframe body matches src/app.html
	$effect(() => {
		document.body.setAttribute('data-ui-root', '');
	});
</script>

{#if theme === 'side-by-side'}
	<div class="sb-side-by-side">
		<ThemeProvider scoped theme="light">
			<section class="sb-pane" data-theme="light">
				<span class="sb-pane-label">Light</span>
				{@render children?.()}
			</section>
		</ThemeProvider>

		<ThemeProvider scoped theme="dark">
			<section class="sb-pane" data-theme="dark">
				<span class="sb-pane-label">Dark</span>
				{@render children?.()}
			</section>
		</ThemeProvider>
	</div>
{:else}
	<ThemeProvider {theme}>
		{@render children?.()}
	</ThemeProvider>
{/if}

<style>
	.sb-side-by-side {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
		min-height: 100vh;
		margin: -1rem; /* Counteract Storybook's default canvas padding */
	}

	.sb-pane {
		position: relative;
		padding: var(--space-6);
		background-color: var(--surface-canvas);
		color: var(--text-primary);
	}

	.sb-pane + .sb-pane {
		border-left: 1px solid var(--border-subtle);
	}

	.sb-pane-label {
		display: inline-block;
		margin-bottom: var(--space-4);
		padding: 2px 8px;
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--text-muted);
		background-color: var(--surface-subtle);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-sm);
	}
</style>
