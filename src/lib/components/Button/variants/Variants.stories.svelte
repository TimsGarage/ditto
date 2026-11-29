<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import Button from '../Button.svelte';

	const { Story } = defineMeta({
		title: 'Atoms/Button/Variants',
		component: Button,
		tags: ['autodocs'],
		argTypes: {
			variant: {
				control: 'select',
				options: ['primary', 'secondary', 'outline', 'ghost', 'danger']
			},
			padding: {
				control: 'select',
				options: ['none', 'xs', 'sm', 'md', 'lg']
			},
			size: {
				control: 'select',
				options: ['sm', 'md', 'lg']
			},
			disabled: { control: 'boolean' }
		},
		args: {
			padding: 'md',
			size: 'md',
			disabled: false
		}
	});
</script>

{#snippet template(args: any)}
	<Button {...args}>{args.variant}</Button>
{/snippet}

<Story name="primary" args={{ variant: 'primary' }} {template} />
<Story name="secondary" args={{ variant: 'secondary' }} {template} />
<Story name="outline" args={{ variant: 'outline' }} {template} />
<Story name="ghost" args={{ variant: 'ghost' }} {template} />
<Story name="danger" args={{ variant: 'danger' }} {template} />
