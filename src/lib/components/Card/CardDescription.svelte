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

<p data-slot="card-description" class={['ui-card__description', className]} {...rest}>
	{@render children?.()}
</p>

<style>
	@layer components {
		.ui-card__description {
			margin: 0;
			font-size: var(--text-sm);
			line-height: var(--leading-normal);
			color: var(--text-secondary);
		}
	}
</style>
