<script lang="ts">
	import { ArrowRight, HeartHandshake } from 'lucide-svelte';
	import MinistryCard from '$lib/components/MinistryCard.svelte';
	import SectionIntro from '$lib/components/SectionIntro.svelte';
	import { donateUrl, ministries } from '$lib/content';
</script>

<svelte:head>
	<title>Ministries | The Potter's Hands Global</title>
	<meta
		name="description"
		content="Explore The Potter's Hands Global ministries serving train station children, a children's home, education, food distribution, income programs, and water wells."
	/>
</svelte:head>

<section class="page-hero">
	<div class="container page-hero-grid">
		<div>
			<p class="eyebrow">Ministries</p>
			<h1 class="display">Local teams, practical care, lasting restoration.</h1>
		</div>
		<p class="lead">
			The work is intentionally holistic: rescue children from unsafe places, educate students,
			provide food and winter supplies, help families earn income, and bring clean water to villages.
		</p>
	</div>
</section>

<section class="section">
	<div class="container ministries-grid">
		{#each ministries as ministry}
			<MinistryCard {ministry} />
		{/each}
	</div>
</section>

<section class="section detail-band">
	<div class="container detail-grid">
		<SectionIntro
			eyebrow="Self-sustaining income"
			title="Dignity grows when families can build their own future."
			text="Income programs include sewing centers for women, livestock breeding for widows, small-business start-up kits for families, and microfinance teaching that helps participants save and create opportunity for others."
		/>
		<div class="detail-copy surface">
			<h2>What donor support helps fund</h2>
			<ul>
				<li>Food, blankets, clothing, school supplies, and hygiene resources.</li>
				<li>Teacher and staff support for the village school.</li>
				<li>Safe housing and daily care in the children's home.</li>
				<li>Water well installations in remote villages.</li>
				<li>Local leader travel, food, and gospel resources.</li>
			</ul>
		</div>
	</div>
</section>

<section class="section cta-section">
	<div class="container cta-grid">
		<h2 class="display">Fuel the next act of care.</h2>
		<div>
			<p>
				Your gift can meet urgent needs and fund durable ministry through leaders who already know
				the communities they serve.
			</p>
			<a class="button button-primary" href={donateUrl} target="_blank" rel="noreferrer">
				<HeartHandshake size={19} aria-hidden="true" />
				Donate securely
			</a>
			<a class="button button-soft" href="/get-involved">
				Get involved
				<ArrowRight size={18} aria-hidden="true" />
			</a>
		</div>
	</div>
</section>

<style>
	.page-hero {
		padding-block: clamp(4.5rem, 10vw, 8rem) clamp(3rem, 7vw, 5rem);
	}

	.page-hero-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(18rem, 0.72fr);
		gap: var(--space-3xl);
		align-items: end;
	}

	h1 {
		max-width: 11ch;
		margin: var(--space-md) 0 0;
		font-size: clamp(3rem, 7vw, 6rem);
	}

	.ministries-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(295px, 1fr));
		gap: var(--space-xl);
	}

	.detail-band {
		background: oklch(89% 0.044 80);
	}

	.detail-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(18rem, 0.72fr);
		gap: var(--space-3xl);
		align-items: start;
	}

	.detail-copy {
		padding: clamp(1.4rem, 4vw, 2.2rem);
	}

	.detail-copy h2 {
		margin: 0 0 var(--space-lg);
		font-family: var(--font-display);
		font-size: clamp(1.7rem, 4vw, 2.7rem);
		line-height: 1.05;
	}

	.detail-copy ul {
		display: grid;
		gap: var(--space-md);
		margin: 0;
		padding-left: 1.2rem;
		color: var(--ink-muted);
	}

	.cta-section {
		background: var(--ink);
		color: var(--paper);
	}

	.cta-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(18rem, 0.72fr);
		gap: var(--space-3xl);
		align-items: center;
	}

	.cta-grid h2 {
		max-width: 10ch;
		margin: 0;
		font-size: clamp(3rem, 8vw, 7rem);
	}

	.cta-grid p {
		color: oklch(84% 0.025 78);
	}

	.cta-grid .button {
		margin: var(--space-sm) var(--space-sm) 0 0;
	}

	.cta-grid .button-primary {
		background: var(--saffron);
		color: var(--ink);
	}

	@media (max-width: 820px) {
		.page-hero-grid,
		.detail-grid,
		.cta-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
