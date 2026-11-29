<script>
	/**
	 * @type {{
	 *   class?: string,
	 *   children?: import('svelte').Snippet,
	 *   [key: string]: any
	 * }}
	 */
	let { class: className = '', children, ...rest } = $props();
</script>

<div data-slot="card-body" data-card-section class={['ui-card__body', className]} {...rest}>
	{@render children?.()}
</div>

<style>
	@layer components {
		.ui-card__body {
			flex: 1; /* Pushes CardFooter to the bottom inside equal-height CSS Grids */
			padding-inline: var(--space-5);
			font-size: var(--text-sm);
			color: var(--text-primary);
		}
	}
</style>
