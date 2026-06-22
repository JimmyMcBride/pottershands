<script lang="ts">
	import {
		ArrowRight,
		BookOpen,
		Droplets,
		ExternalLink,
		GraduationCap,
		HeartHandshake,
		Mail,
		MapPin,
		ShieldCheck
	} from 'lucide-svelte';
	import MinistryCard from '$lib/components/MinistryCard.svelte';
	import QuoteBlock from '$lib/components/QuoteBlock.svelte';
	import SectionIntro from '$lib/components/SectionIntro.svelte';
	import {
		donateUrl,
		ein,
		emailAddress,
		givingLevels,
		involvementActions,
		ministries,
		partnerOrganizations
	} from '$lib/content';

	const featuredMinistries = ministries.slice(0, 4);
	const stats = [
		{ value: '400', label: 'students served through the village school' },
		{ value: '90', label: 'children from the slum receiving free education' },
		{ value: '2021', label: "year the children's home opened" }
	];
	const focusAreas = [
		{ icon: BookOpen, title: 'Gospel hope', text: 'Equip indigenous leaders to share the word of God in places with limited access to the gospel.' },
		{ icon: HeartHandshake, title: 'Practical rescue', text: 'Meet immediate needs for orphans, widows, day laborers, and families in crisis.' },
		{ icon: GraduationCap, title: 'Lasting development', text: 'Support education, income programs, safe water, and community restoration.' },
		{ icon: Droplets, title: 'Clean water', text: 'Install wells where villages face contaminated water and preventable disease.' }
	];
</script>

<svelte:head>
	<title>The Potter's Hands Global | Hope and care in South Asia</title>
	<meta
		name="description"
		content="Partner with The Potter's Hands Global to equip frontline workers serving poor, widowed, orphaned, and vulnerable communities in South Asia."
	/>
	<meta property="og:title" content="The Potter's Hands Global" />
	<meta property="og:description" content="Gospel hope and practical care for vulnerable communities in South Asia." />
	<meta property="og:image" content="/images/hero-potters-hands.webp" />
</svelte:head>

<section class="hero">
	<div class="hero-media" aria-hidden="true">
		<img src="/images/hero-potters-hands.webp" alt="" />
	</div>
	<div class="container hero-grid">
		<div class="hero-copy">
			<p class="eyebrow">South Asia mission and community care</p>
			<h1 class="display">Hope shaped by faithful hands.</h1>
			<p class="lead">
				The Potter's Hands Global strengthens indigenous frontline workers as they serve the poor,
				widows, orphans, and vulnerable communities with gospel hope and practical care.
			</p>
			<div class="hero-actions">
				<a class="button button-primary" href={donateUrl} target="_blank" rel="noreferrer">
					<HeartHandshake size={19} aria-hidden="true" />
					Give securely
				</a>
				<a class="button button-soft" href="/ministries">
					See ministries
					<ArrowRight size={18} aria-hidden="true" />
				</a>
			</div>
		</div>
	</div>
</section>

<section class="section mission-band">
	<div class="container mission-grid">
		<SectionIntro
			eyebrow="Why this work matters"
			title="A rescue mission for communities left without a way forward."
			text="South Asia has one of the world's highest concentrations of people groups with limited access to the gospel. Local leaders are already near the need. Your partnership helps them bring food, school, shelter, water, and the message of Christ."
		/>
		<div class="mission-note surface">
			<MapPin size={26} aria-hidden="true" />
			<p>
				From children abandoned at train stations to widows without safe water, the ministry focuses on
				holistic restoration: urgent care today and durable opportunity tomorrow.
			</p>
		</div>
	</div>
</section>

<section class="section partners-section">
	<div class="container">
		<SectionIntro
			eyebrow="Trusted relationships"
			title="Organizations serving alongside the mission."
			text="The Potter's Hands Global works with mission partners who share a commitment to gospel hope, local leadership, and practical care."
		/>
		<div class="partner-grid">
			{#each partnerOrganizations as partner}
				<a class="partner-link surface" href={partner.href} target="_blank" rel="noreferrer">
					<span>{partner.name}</span>
					<ExternalLink size={18} aria-hidden="true" />
				</a>
			{/each}
		</div>
	</div>
</section>

<section class="section">
	<div class="container">
		<SectionIntro
			eyebrow="Impact pathways"
			title="Your gift moves through trusted frontline teams."
			text="Every pathway is built around local relationships, practical dignity, and spiritual care."
		/>
		<div class="focus-grid">
			{#each focusAreas as area}
				{@const Icon = area.icon}
				<article class="focus-item surface">
					<Icon class="focus-icon" size={28} aria-hidden="true" />
					<h3>{area.title}</h3>
					<p>{area.text}</p>
				</article>
			{/each}
		</div>
	</div>
</section>

<section class="section ministry-preview">
	<div class="container preview-head">
		<SectionIntro
			eyebrow="Ministry snapshot"
			title="Care that meets people where poverty is most visible."
			text="The work spans rescue, shelter, education, emergency aid, income development, and clean water."
		/>
		<a class="button button-soft" href="/ministries">
			All ministries
			<ArrowRight size={18} aria-hidden="true" />
		</a>
	</div>
	<div class="container ministry-grid">
		{#each featuredMinistries as ministry}
			<MinistryCard {ministry} compact />
		{/each}
	</div>
</section>

<section class="section giving-section">
	<div class="container giving-grid">
		<div>
			<SectionIntro
				eyebrow="Giving ladder"
				title="Concrete ways generosity becomes care."
				text="Use these examples to choose a giving level, then complete the gift through the secure Network for Good page."
			/>
			<a class="button button-primary giving-cta" href={donateUrl} target="_blank" rel="noreferrer">
				<HeartHandshake size={19} aria-hidden="true" />
				Donate now
			</a>
		</div>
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

<section class="section">
	<div class="container action-grid">
		{#each involvementActions as action}
			<a class="action-tile" href={action.href} target={action.href.startsWith('http') ? '_blank' : undefined} rel={action.href.startsWith('http') ? 'noreferrer' : undefined}>
				<span>{action.title}</span>
				<p>{action.text}</p>
			</a>
		{/each}
	</div>
</section>

<section class="section trust-section">
	<div class="container trust-grid">
		<QuoteBlock
			quote="Like clay in the hand of the potter, so are you in my hand."
			cite="Jeremiah 18"
		/>
		<div class="trust-copy">
			<p class="eyebrow">Trust and stewardship</p>
			<h2 class="display">Give with clarity.</h2>
			<p>
				The Potter's Hands Global is a registered 501(c)(3) nonprofit. Gifts are received through a
				secure Network for Good donation page, and the ministry can provide updates for prayer partners
				who request them.
			</p>
			<div class="trust-badge">
				<ShieldCheck size={21} aria-hidden="true" />
				501(c)(3) EIN {ein}
			</div>
			<a class="button button-soft" href={`mailto:${emailAddress}`}>
				<Mail size={18} aria-hidden="true" />
				Ask a question
			</a>
		</div>
	</div>
</section>

<style>
	.hero {
		position: relative;
		isolation: isolate;
		height: calc(100svh - 4.75rem);
		min-height: 0;
		max-height: calc(100svh - 4.75rem);
		overflow: clip;
	}

	.hero-media {
		position: absolute;
		inset: 0;
		z-index: -1;
	}

	.hero-media::after {
		position: absolute;
		inset: 0;
		content: '';
		background:
			linear-gradient(90deg, oklch(95% 0.03 78) 0%, oklch(95% 0.03 78 / 0.92) 25%, transparent 64%),
			linear-gradient(180deg, transparent 58%, var(--linen) 100%);
	}

	.hero-media img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.hero-grid {
		display: grid;
		align-items: center;
		min-height: inherit;
		height: 100%;
		padding-block: clamp(2rem, 5vw, 4.5rem);
	}

	.hero-copy {
		display: grid;
		gap: var(--space-lg);
		max-width: 610px;
	}

	h1 {
		margin: 0;
		max-width: 9.2ch;
		font-size: clamp(3.4rem, 7.2vw, 6.35rem);
		color: var(--ink);
	}

	.hero-copy .lead {
		max-width: 38rem;
		color: oklch(32% 0.04 100);
	}

	.hero-actions,
	.preview-head,
	.mission-grid,
	.giving-grid,
	.trust-grid {
		display: grid;
		gap: var(--space-2xl);
	}

	.hero-actions {
		grid-template-columns: repeat(2, max-content);
	}

	.mission-grid {
		grid-template-columns: minmax(0, 1fr) minmax(17rem, 0.45fr);
		align-items: end;
	}

	.mission-note {
		display: grid;
		gap: var(--space-lg);
		padding: clamp(1.35rem, 3vw, 2rem);
	}

	.mission-note :global(svg),
	.focus-item :global(.focus-icon) {
		color: var(--clay-deep);
	}

	.mission-note p,
	.focus-item p,
	.trust-copy p {
		margin: 0;
		color: var(--ink-muted);
	}

	.focus-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
		gap: var(--space-lg);
		margin-top: var(--space-3xl);
	}

	.partners-section {
		background: oklch(92% 0.036 82);
	}

	.partner-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
		gap: var(--space-md);
		margin-top: var(--space-2xl);
	}

	.partner-link {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-lg);
		min-height: 5rem;
		padding: 1rem 1.1rem;
		color: var(--ink);
		font-weight: 900;
		line-height: 1.2;
		text-decoration: none;
		transition:
			transform 180ms ease,
			background 180ms ease,
			border-color 180ms ease;
	}

	.partner-link:hover {
		transform: translateY(-2px);
		border-color: oklch(67% 0.055 80 / 0.55);
		background: var(--paper);
	}

	.partner-link :global(svg) {
		flex: 0 0 auto;
		color: var(--clay-deep);
	}

	.focus-item {
		display: grid;
		gap: var(--space-md);
		padding: clamp(1.2rem, 3vw, 1.7rem);
	}

	.focus-item h3 {
		margin: 0;
		font-family: var(--font-display);
		font-size: 1.45rem;
		line-height: 1.1;
	}

	.preview-head {
		grid-template-columns: minmax(0, 1fr) auto;
		align-items: end;
	}

	.ministry-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(245px, 1fr));
		gap: var(--space-lg);
		margin-top: var(--space-2xl);
	}

	.giving-section {
		background: oklch(89% 0.045 78);
	}

	.giving-grid {
		grid-template-columns: minmax(0, 0.82fr) minmax(18rem, 1fr);
		align-items: start;
	}

	.giving-cta {
		margin-top: var(--space-xl);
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

	.giving-row span {
		color: var(--ink-muted);
	}

	.action-grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		border-top: 1px solid var(--line);
		border-bottom: 1px solid var(--line);
	}

	.action-tile {
		display: grid;
		gap: var(--space-md);
		min-height: 15rem;
		align-content: end;
		padding: clamp(1.2rem, 3vw, 2rem);
		text-decoration: none;
		transition: background 180ms ease;
	}

	.action-tile + .action-tile {
		border-left: 1px solid var(--line);
	}

	.action-tile:hover {
		background: oklch(94% 0.036 78);
	}

	.action-tile span {
		font-family: var(--font-display);
		font-size: clamp(2rem, 4vw, 3.1rem);
		font-weight: 850;
		line-height: 0.95;
	}

	.action-tile p {
		margin: 0;
		color: var(--ink-muted);
	}

	.trust-grid {
		grid-template-columns: minmax(0, 1fr) minmax(18rem, 0.72fr);
		align-items: center;
	}

	.trust-copy {
		display: grid;
		gap: var(--space-lg);
	}

	.trust-copy h2 {
		margin: 0;
		font-size: clamp(2.3rem, 6vw, 5rem);
	}

	.trust-badge {
		display: inline-flex;
		width: fit-content;
		align-items: center;
		gap: 0.5rem;
		border-radius: 999px;
		background: oklch(92% 0.045 138);
		color: var(--moss);
		padding: 0.55rem 0.8rem;
		font-weight: 900;
	}

	@media (max-width: 860px) {
		.hero {
			display: grid;
			grid-template-rows: minmax(11rem, 36%) minmax(0, 1fr);
			min-height: 0;
		}

		.hero-media {
			position: relative;
			height: auto;
			min-height: 0;
		}

		.hero-media::after {
			background: linear-gradient(180deg, transparent, var(--linen));
		}

		.hero-grid {
			align-items: start;
			min-height: auto;
			padding-block: clamp(1.25rem, 4vh, 2rem);
		}

		.hero-copy {
			gap: var(--space-md);
			max-width: 100%;
		}

		h1 {
			max-width: 8.8ch;
			font-size: clamp(2.35rem, 10vw, 3.45rem);
		}

		.hero-copy .lead {
			font-size: 1rem;
			line-height: 1.4;
		}

		.hero-actions,
		.mission-grid,
		.preview-head,
		.giving-grid,
		.trust-grid {
			grid-template-columns: 1fr;
		}

		.hero-actions {
			align-items: stretch;
			gap: var(--space-sm);
		}

		.action-grid {
			grid-template-columns: 1fr 1fr;
		}

		.action-tile:nth-child(3) {
			border-left: 0;
			border-top: 1px solid var(--line);
		}

		.action-tile:nth-child(4) {
			border-top: 1px solid var(--line);
		}
	}

	@media (max-width: 560px) {
		.hero-actions,
		.action-grid {
			grid-template-columns: 1fr;
		}

		.hero-actions .button-soft {
			display: none;
		}

		.action-tile + .action-tile {
			border-left: 0;
			border-top: 1px solid var(--line);
		}

		.giving-row {
			grid-template-columns: 1fr;
			gap: var(--space-sm);
		}

		.partner-link {
			min-height: 4.5rem;
		}
	}
</style>
