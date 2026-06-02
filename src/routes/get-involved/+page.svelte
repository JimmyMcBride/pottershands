<script lang="ts">
	import { ArrowRight, HeartHandshake, Mail } from 'lucide-svelte';
	import SectionIntro from '$lib/components/SectionIntro.svelte';
	import { donateUrl, emailAddress, givingLevels, involvementActions } from '$lib/content';
</script>

<svelte:head>
	<title>Get Involved | The Potter's Hands Global</title>
	<meta
		name="description"
		content="Pray, mobilize, give, or ask about future trips with The Potter's Hands Global."
	/>
</svelte:head>

<section class="page-hero">
	<div class="container page-hero-grid">
		<div>
			<p class="eyebrow">Get involved</p>
			<h1 class="display">Partner through prayer, generosity, and mobilization.</h1>
		</div>
		<p class="lead">
			Because this region is highly sensitive, prayer updates are handled by email. Send a note to
			subscribe, mobilize a group, ask about trips, or learn where help is most needed now.
		</p>
	</div>
</section>

<section class="section">
	<div class="container involvement-grid">
		{#each involvementActions as action}
			<a class="involvement-card surface" href={action.href} target={action.href.startsWith('http') ? '_blank' : undefined} rel={action.href.startsWith('http') ? 'noreferrer' : undefined}>
				<span>{action.title}</span>
				<p>{action.text}</p>
				<ArrowRight size={19} aria-hidden="true" />
			</a>
		{/each}
	</div>
</section>

<section class="section giving-section">
	<div class="container giving-grid">
		<SectionIntro
			eyebrow="Ways to give"
			title="A few concrete examples from the field."
			text="These amounts are examples from current ministry needs. Every gift can help local leaders meet urgent needs and build long-term stability."
		/>
		<div class="giving-list">
			{#each givingLevels as level}
				<div class="giving-row surface">
					<strong>{level.amount}</strong>
					<span>{level.description}</span>
				</div>
			{/each}
		</div>
	</div>
</section>

<section class="section scripture-section">
	<div class="container scripture-grid">
		<div>
			<p class="eyebrow">Generosity</p>
			<h2 class="display">Supplying needs, overflowing in thanksgiving.</h2>
		</div>
		<div class="scripture-copy">
			<p>
				"You will be enriched in every way to be generous in every way, which through us will
				produce thanksgiving to God."
			</p>
			<p class="cite">2 Corinthians 9</p>
			<div class="scripture-actions">
				<a class="button button-primary" href={donateUrl} target="_blank" rel="noreferrer">
					<HeartHandshake size={19} aria-hidden="true" />
					Donate
				</a>
				<a class="button button-soft" href={`mailto:${emailAddress}?subject=Potter's%20Hands%20Global%20Involvement`}>
					<Mail size={18} aria-hidden="true" />
					Email us
				</a>
			</div>
		</div>
	</div>
</section>

<style>
	.page-hero {
		padding-block: clamp(4.5rem, 10vw, 8rem) clamp(3rem, 7vw, 5rem);
	}

	.page-hero-grid,
	.giving-grid,
	.scripture-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(18rem, 0.78fr);
		gap: var(--space-3xl);
		align-items: start;
	}

	h1 {
		max-width: 11ch;
		margin: var(--space-md) 0 0;
		font-size: clamp(3rem, 7vw, 6rem);
	}

	.involvement-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
		gap: var(--space-lg);
	}

	.involvement-card {
		display: grid;
		gap: var(--space-md);
		align-content: space-between;
		min-height: 18rem;
		padding: clamp(1.3rem, 4vw, 2rem);
		text-decoration: none;
		transition:
			transform 180ms ease,
			background 180ms ease;
	}

	.involvement-card:hover {
		transform: translateY(-2px);
		background: oklch(96% 0.032 80);
	}

	.involvement-card span {
		font-family: var(--font-display);
		font-size: clamp(2rem, 4vw, 3.1rem);
		font-weight: 850;
		line-height: 0.95;
	}

	.involvement-card p,
	.scripture-copy p {
		margin: 0;
		color: var(--ink-muted);
	}

	.involvement-card :global(svg) {
		color: var(--clay-deep);
	}

	.giving-section {
		background: oklch(89% 0.044 80);
	}

	.giving-list {
		display: grid;
		gap: var(--space-md);
	}

	.giving-row {
		display: grid;
		grid-template-columns: 5.5rem 1fr;
		gap: var(--space-lg);
		align-items: start;
		padding: 1rem;
	}

	.giving-row strong {
		color: var(--clay-deep);
		font-family: var(--font-display);
		font-size: 1.65rem;
		line-height: 1;
	}

	.scripture-section {
		background: var(--ink);
		color: var(--paper);
	}

	.scripture-grid h2 {
		max-width: 11ch;
		margin: var(--space-md) 0 0;
		font-size: clamp(2.8rem, 8vw, 6.5rem);
	}

	.scripture-copy {
		display: grid;
		gap: var(--space-lg);
	}

	.scripture-copy p {
		color: oklch(86% 0.024 78);
		font-size: clamp(1.1rem, 2vw, 1.3rem);
	}

	.scripture-copy .cite {
		color: var(--saffron);
		font-weight: 900;
	}

	.scripture-actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-md);
	}

	.scripture-actions .button-primary {
		background: var(--saffron);
		color: var(--ink);
	}

	@media (max-width: 820px) {
		.page-hero-grid,
		.giving-grid,
		.scripture-grid {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 560px) {
		.giving-row {
			grid-template-columns: 1fr;
			gap: var(--space-sm);
		}
	}
</style>
