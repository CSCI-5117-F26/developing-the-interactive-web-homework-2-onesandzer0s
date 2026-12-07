<script lang="ts">
	import './app.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta name="theme-color" content="#008080" />
	<meta name="description" content="TODO.md — your personal to-do list, with a Windows 95 twist." />
</svelte:head>

<div class="desktop">
	<div class="desktop-shortcut" aria-hidden="true">
		<span class="shortcut-icon">📝</span>
		<span>TODO.md</span>
	</div>
	{@render children()}
	<footer class="taskbar">
		<div class="start-button"><span class="start-flag">❖</span> Start</div>
		<span class="taskbar-divider"></span>
		<div class="taskbar-app"><span class="taskbar-icon">📝</span> TODO.md</div>
		<div class="taskbar-clock">get a watch</div>
	</footer>
</div>

<style>
	:global(*) {
		box-sizing: border-box;
	}

	:global(html) {
		min-width: 320px;
		min-height: 100%;
		background: #008080;
	}

	:global(body) {
		min-width: 320px;
		min-height: 100vh;
		margin: 0;
		color: #111;
		font-family: Tahoma, 'MS Sans Serif', 'Segoe UI', sans-serif;
		font-size: 13px;
	}

	:global(button),
	:global(input),
	:global(textarea) {
		font: inherit;
	}

	:global(button),
	:global(a) {
		-webkit-tap-highlight-color: transparent;
	}

	:global(a) {
		color: #000080;
	}

	:global(button:focus-visible),
	:global(a:focus-visible),
	:global(input:focus-visible),
	:global(textarea:focus-visible) {
		outline: 1px dotted #111;
		outline-offset: 2px;
	}

	:global(.desktop) {
		min-height: 100vh;
		padding: 26px 26px 62px;
		background-color: #008080;
		background-image: radial-gradient(#ffffff13 1px, transparent 1px);
		background-position: 0 0;
		background-size: 4px 4px;
	}

	.desktop-shortcut {
		display: grid;
		width: 76px;
		justify-items: center;
		gap: 5px;
		margin: 0 0 24px;
		color: white;
		font-size: 11px;
		text-align: center;
		text-shadow: 1px 1px #000;
	}

	.shortcut-icon {
		display: grid;
		width: 38px;
		height: 38px;
		place-items: center;
		border: 1px solid #fff;
		background: linear-gradient(135deg, #fff 0 48%, #c0c0c0 49% 100%);
		box-shadow: 2px 2px #004d4d;
		font-size: 22px;
		text-shadow: none;
	}

	.taskbar {
		position: fixed;
		z-index: 20;
		right: 0;
		bottom: 0;
		left: 0;
		display: flex;
		height: 43px;
		align-items: center;
		gap: 8px;
		padding: 4px 7px;
		border-top: 2px solid #fff;
		background: #c0c0c0;
		box-shadow: 0 -1px #808080;
	}

	.start-button,
	.taskbar-app,
	.taskbar-clock {
		display: flex;
		height: 31px;
		align-items: center;
		border: 2px outset #dfdfdf;
		background: #c0c0c0;
		color: #111;
		font-weight: 700;
	}

	.start-button {
		gap: 5px;
		padding: 0 10px 0 7px;
		font-size: 13px;
	}

	.start-flag {
		color: #000080;
		font-size: 18px;
	}

	.taskbar-divider {
		width: 2px;
		height: 28px;
		border-right: 1px solid #fff;
		border-left: 1px solid #808080;
	}

	.taskbar-app {
		gap: 6px;
		min-width: 170px;
		padding: 0 10px;
		border-style: inset;
		background: #d3d3d3;
		font-size: 12px;
	}

	.taskbar-icon {
		font-size: 14px;
	}

	.taskbar-clock {
		margin-left: auto;
		padding: 0 12px;
		border-style: inset;
		font-size: 11px;
		font-weight: 400;
	}

	@media (max-width: 600px) {
		:global(.desktop) {
			padding: 14px 12px 58px;
		}

		.desktop-shortcut {
			margin-bottom: 14px;
		}

		.taskbar {
			height: 41px;
		}

		.taskbar-app {
			min-width: 0;
			flex: 1;
		}
	}
</style>
