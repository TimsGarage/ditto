<script module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import CardRoot from './CardRoot.svelte';
	import CardHeader from './CardHeader.svelte';
	import CardTitle from './CardTitle.svelte';
	import CardDescription from './CardDescription.svelte';
	import CardBody from './CardBody.svelte';
	import CardFooter from './CardFooter.svelte';
	import { Card } from './index.js';

	const { Story } = defineMeta({
		title: 'Layout/Card',
		component: CardRoot,
		subcomponents: {
			CardHeader,
			CardTitle,
			CardDescription,
			CardBody,
			CardFooter
		},
		tags: ['autodocs'],
		argTypes: {
			variant: {
				control: 'select',
				options: ['elevated', 'outlined', 'subtle']
			},
			padding: {
				control: 'select',
				options: ['none', 'sm', 'md', 'lg']
			},
			interactive: {
				control: 'boolean'
			}
		},
		args: {
			variant: 'elevated',
			padding: 'md',
			interactive: false
		}
	});
</script>

<Story name="default">
	{#snippet template(args)}
		<div style="max-width: 420px;">
			<Card.Root {...args}>
				<Card.Header>
					<Card.Title>Title of the Card</Card.Title>
					<Card.Description>Card Description in the Header</Card.Description>
				</Card.Header>
				<Card.Body>Body of the Card</Card.Body>
				<Card.Footer bordered>Footer of the card. Bordered.</Card.Footer>
			</Card.Root>
		</div>
	{/snippet}
</Story>
