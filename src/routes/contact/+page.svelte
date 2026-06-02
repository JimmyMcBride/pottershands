<script lang="ts">
	import { ArrowRight, ExternalLink, Mail, ShieldCheck } from 'lucide-svelte';
	import { donateUrl, ein, emailAddress } from '$lib/content';
</script>

<svelte:head>
	<title>Contact | The Potter's Hands Global</title>
	<meta
		name="description"
		content="Contact The Potter's Hands Global about prayer updates, giving, trips, or ministry questions."
	/>
</svelte:head>

<section class="contact-hero">
	<div class="container contact-grid">
		<div class="contact-copy">
			<p class="eyebrow">Contact us</p>
			<h1 class="display">Start with a secure email.</h1>
			<p class="lead">
				For prayer updates, questions, group mobilization, trip interest, or donor conversations, send
				a note directly to the ministry team.
			</p>
			<div class="contact-actions">
				<a class="button button-primary" href={`mailto:${emailAddress}?subject=Potter's%20Hands%20Global`}>
					<Mail size={19} aria-hidden="true" />
					Email the team
				</a>
				<a class="button button-soft" href={donateUrl} target="_blank" rel="noreferrer">
					Donate
					<ArrowRight size={18} aria-hidden="true" />
				</a>
			</div>
		</div>

		<aside class="contact-panel surface" aria-label="Contact details">
			<div>
				<p class="panel-label">Email</p>
				<a href={`mailto:${emailAddress}`}>{emailAddress}</a>
			</div>
			<div>
				<p class="panel-label">Social</p>
				<a href="https://www.facebook.com/profile.php?id=100086129817081" target="_blank" rel="noreferrer">
					<ExternalLink size={18} aria-hidden="true" />
					Facebook
				</a>
			</div>
			<div>
				<p class="panel-label">Nonprofit status</p>
				<span><ShieldCheck size={18} aria-hidden="true" />501(c)(3) EIN {ein}</span>
			</div>
		</aside>
	</div>
</section>

<section class="section note-section">
	<div class="container note-grid">
		<h2 class="display">Prayer updates are handled carefully.</h2>
		<p>
			Because the ministry works in a highly sensitive region, newsletter requests are handled by direct
			email. Tell the team you want to subscribe, and they will follow up with the current prayer needs
			and appropriate security guidance.
		</p>
	</div>
</section>

<style>
	.contact-hero {
		padding-block: clamp(4.5rem, 10vw, 8rem);
	}

	.contact-grid,
	.note-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(18rem, 0.72fr);
		gap: var(--space-3xl);
		align-items: center;
	}

	h1 {
		max-width: 9ch;
		margin: var(--space-md) 0 var(--space-xl);
		font-size: clamp(3.2rem, 8vw, 6.4rem);
	}

	.contact-actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-md);
		margin-top: var(--space-xl);
	}

	.contact-panel {
		display: grid;
		gap: var(--space-xl);
		padding: clamp(1.4rem, 4vw, 2.25rem);
	}

	.contact-panel > div {
		display: grid;
		gap: var(--space-sm);
	}

	.panel-label {
		margin: 0;
		color: var(--clay-deep);
		font-size: 0.78rem;
		font-weight: 900;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	.contact-panel a,
	.contact-panel span {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		color: var(--ink);
		font-weight: 850;
		text-decoration: none;
		word-break: break-word;
	}

	.note-section {
		background: var(--moss);
		color: var(--paper);
	}

	.note-grid h2 {
		max-width: 11ch;
		margin: 0;
		font-size: clamp(2.8rem, 8vw, 6.2rem);
	}

	.note-grid p {
		margin: 0;
		color: oklch(87% 0.024 105);
	}

	@media (max-width: 820px) {
		.contact-grid,
		.note-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
