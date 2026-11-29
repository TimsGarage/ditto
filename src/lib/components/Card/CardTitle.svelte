<script lang="ts">
	type CardTitleTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div';

	interface Props {
		as?: CardTitleTag;
		class?: string;
		children?: import('svelte').Snippet;
		[key: string]: any;
	}

	let { as = 'h3', class: className = '', children, ...rest }: Props = $props();
</script>

<svelte:element this={as} data-slot="card-title" class={['ui-card__title', className]} {...rest}>
	{@render children?.()}
</svelte:element>

<style>
	@layer components {
		.ui-card__title {
			margin: 0;
			font-size: var(--text-md);
			font-weight: var(--font-semibold);
			line-height: var(--leading-tight);
			color: var(--text-primary);
		}
	}
</style>
