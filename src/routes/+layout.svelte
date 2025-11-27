<script lang="ts">
	import "../app.css";
	import Navbar from "$lib/components/Navbar.svelte";
	import Footer from "$lib/components/Footer.svelte";
	import favicon from "$lib/assets/favicon.svg";

	let { children } = $props();

	// 3D Background Logic (Emojis + Comments)
	const items = [
		"😊",
		"🚀",
		"✨",
		"🤖",
		"💡",
		"🎉",
		"🧠",
		"⚡",
		"I love this!",
		"Amazing AI",
		"Mind blowing",
		"Cool design",
	];

	// Create more items for a denser field
	const backgroundItems = Array.from({ length: 50 }, () => ({
		content: items[Math.floor(Math.random() * items.length)],
		left: Math.random() * 100, // position horizontale
		startY: Math.random() * 100, // position verticale (en %)
		scale: 0.6 + Math.random() * 1.4,
		blur: Math.random() * 4,
		rotation: Math.random() * 40 - 20, // petite inclinaison
	}));
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<!-- 
    The 'dark' class is toggled on the <html> element by the Navbar component.
    We rely on CSS variables and the @variant dark in app.css to handle the switch.
-->
<div class="relative min-h-screen w-full overflow-hidden">
	<!-- Animated Background Layer -->
	<div class="fixed inset-0 overflow-hidden pointer-events-none z-0">
		{#each backgroundItems as item}
			<div
				class="absolute will-change-transform font-bold text-slate-500/20"
				style="
				left: {item.left}%;
				top: {item.startY}%;
				transform: rotate({item.rotation}deg);
				font-size: {item.scale}rem;
				filter: blur({item.blur}px);
			"
			>
				{item.content}
			</div>
		{/each}

		<!-- Gradient Blobs (Subtle) -->
		<div
			class="absolute top-0 -left-4 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob"
		></div>
		<div
			class="absolute bottom-0 -right-4 w-96 h-96 bg-cyan-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"
		></div>
	</div>

	<!-- Navbar -->
	<Navbar />

	<!-- Content -->
	<div class="relative z-10 flex flex-col min-h-screen pt-16">
		{@render children()}

		<!-- Footer -->
		<Footer />
	</div>
</div>

<style>
	/* Animation is now defined in app.css via Tailwind theme */
</style>
