<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import { onNavigate } from '$app/navigation';
	import { page } from '$app/stores';
	import { fade } from 'svelte/transition';

	let { children } = $props();
	let loading = $state(false);

	onNavigate(() => {
		loading = true;
		return () => {
			loading = false;
		};
	});
</script>

{#if loading}
	<div class="page-transition" transition:fade={{ duration: 300 }}>
		<div class="loading-spinner">
			<div class="spinner"></div>
			<p>Loading...</p>
		</div>
	</div>
{/if}

<div class="page-container" transition:fade={{ duration: 500 }}>
	{@render children()}
</div>

<style>
	.page-transition {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background: rgba(0, 0, 0, 0.9);
		backdrop-filter: blur(10px);
		display: flex;
		justify-content: center;
		align-items: center;
		z-index: 9999;
	}

	.loading-spinner {
		text-align: center;
		color: #00ffff;
	}

	.spinner {
		width: 50px;
		height: 50px;
		border: 4px solid rgba(0, 255, 247, 0.3);
		border-top: 4px solid #00ffff;
		border-radius: 50%;
		animation: spin 1s linear infinite;
		margin: 0 auto 1rem;
	}

	@keyframes spin {
		0% { transform: rotate(0deg); }
		100% { transform: rotate(360deg); }
	}

	.page-container {
		min-height: 100vh;
	}
</style>
