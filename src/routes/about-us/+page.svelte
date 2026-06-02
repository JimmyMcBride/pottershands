<script lang="ts">
	import { ArrowRight } from 'lucide-svelte';
	import QuoteBlock from '$lib/components/QuoteBlock.svelte';
	import SectionIntro from '$lib/components/SectionIntro.svelte';
</script>

<svelte:head>
	<title>About Us | The Potter's Hands Global</title>
	<meta
		name="description"
		content="Learn the story, mission, and frontline worker focus behind The Potter's Hands Global."
	/>
</svelte:head>

<section class="page-hero">
	<div class="container page-hero-grid">
		<div>
			<p class="eyebrow">About the mission</p>
			<h1 class="display">Restoration for lives poverty tried to mar.</h1>
		</div>
		<p class="lead">
			Just as clay remains in the potter's hands, the people served by this ministry are seen by God.
			The work exists to help vulnerable communities receive care, opportunity, and hope in Christ.
		</p>
	</div>
</section>

<section class="section story-section">
	<div class="container story-grid">
		<QuoteBlock
			quote="Can I not do with you as this potter does?"
			cite="Jeremiah 18"
		/>
		<div class="story-copy">
			<SectionIntro
				eyebrow="Holistic restoration"
				title="Community support that treats body, future, and soul together."
				text="War, natural disasters, political corruption, pandemics, and intense poverty can leave entire communities homeless and without hope. The ministry responds through infrastructure, income programs, orphan care, food distribution, water wells, widow support, education, spiritual growth, and practical development."
			/>
		</div>
	</div>
</section>

<section class="section workers-section">
	<div class="container workers-grid">
		<div class="workers-copy">
			<p class="eyebrow">Frontline workers</p>
			<h2 class="display">Leaders formed by the same hope they now carry.</h2>
			<p>
				The leaders of this team grew up in South Asian slums below poverty level, often without
				food, clothing, or access to education. Someone who knew the Lord met them, taught them God's
				word, and helped them receive an education.
			</p>
			<p>
				That care changed their lives. Today they work hard to help the poor, widows, and orphans
				around them receive the same hope and opportunity for a future.
			</p>
		</div>
		<div class="principles">
			<article class="surface">
				<span>01</span>
				<h3>Local proximity</h3>
				<p>Frontline workers understand the hardship, language, and realities of the communities they serve.</p>
			</article>
			<article class="surface">
				<span>02</span>
				<h3>Practical dignity</h3>
				<p>Support includes food and safety, but also education, income, water, and tools for stability.</p>
			</article>
			<article class="surface">
				<span>03</span>
				<h3>Faithful witness</h3>
				<p>Every act of care points toward the compassion of God and the hope of the gospel.</p>
			</article>
		</div>
	</div>
</section>

<section class="section final-band">
	<div class="container final-grid">
		<h2 class="display">The work is local. The partnership is global.</h2>
		<a class="button button-primary" href="/get-involved">
			Partner with the mission
			<ArrowRight size={18} aria-hidden="true" />
		</a>
	</div>
</section>

<style>
	.page-hero {
		padding-block: clamp(4.5rem, 10vw, 8rem) clamp(3rem, 7vw, 5rem);
	}

	.page-hero-grid,
	.story-grid,
	.workers-grid,
	.final-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(18rem, 0.74fr);
		gap: var(--space-3xl);
		align-items: center;
	}

	h1 {
		max-width: 10ch;
		margin: var(--space-md) 0 0;
		font-size: clamp(3rem, 7vw, 6rem);
	}

	.story-section {
		background: oklch(89% 0.044 80);
	}

	.workers-copy {
		display: grid;
		gap: var(--space-lg);
	}

	.workers-copy h2,
	.final-grid h2 {
		margin: 0;
		font-size: clamp(2.5rem, 7vw, 5.7rem);
		line-height: 1;
	}

	.workers-copy p:not(.eyebrow) {
		margin: 0;
		color: var(--ink-muted);
	}

	.principles {
		display: grid;
		gap: var(--space-lg);
	}

	.principles article {
		display: grid;
		gap: var(--space-sm);
		padding: clamp(1.1rem, 3vw, 1.6rem);
	}

	.principles span {
		color: var(--clay-deep);
		font-family: var(--font-display);
		font-size: 1.65rem;
		font-weight: 900;
	}

	.principles h3 {
		margin: 0;
		font-family: var(--font-display);
		font-size: 1.6rem;
	}

	.principles p {
		margin: 0;
		color: var(--ink-muted);
	}

	.final-band {
		background: var(--moss);
		color: var(--paper);
	}

	.final-grid h2 {
		max-width: 12ch;
	}

	.final-grid .button-primary {
		justify-self: start;
		background: var(--saffron);
		color: var(--ink);
	}

	@media (max-width: 820px) {
		.page-hero-grid,
		.story-grid,
		.workers-grid,
		.final-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
