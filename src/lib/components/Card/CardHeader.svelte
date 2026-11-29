<script lang="ts">
	interface Props {
		bordered?: boolean;
		action?: import('svelte').Snippet;
		class?: string;
		children?: import('svelte').Snippet;
		[key: string]: any;
	}

	let {
		bordered = false,
		action = undefined,
		class: className = '',
		children,
		...rest
	}: Props = $props();
</script>

<header
	data-slot="card-header"
	data-card-section
	class={['ui-card__header', bordered && 'ui-card__header--bordered', className]}
	{...rest}
>
	<div class="ui-card__header-main">
		{@render children?.()}
	</div>

	{#if action}
		<div class="ui-card__header-action">
			{@render action()}
		</div>
	{/if}
</header>

<style>
	@layer components {
		.ui-card__header {
			display: flex;
			align-items: flex-start;
			justify-content: space-between;
			gap: var(--space-4);
			padding-inline: var(--space-5);
		}

		.ui-card__header-main {
			display: flex;
			flex-direction: column;
			gap: var(--space-1);
			min-width: 0; /* Allows text truncation inside flex children */
		}

		.ui-card__header-action {
			display: flex;
			align-items: center;
			gap: var(--space-2);
			flex-shrink: 0;
		}

		.ui-card__header--bordered {
			padding-bottom: var(--space-5);
			border-bottom: 1px solid var(--border-subtle);
		}
	}
</style>
