<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
</script>

<svelte:head>
	<title>TODO.md</title>
</svelte:head>

<main class="window welcome-window">
	<div class="titlebar">
		<div class="titlebar-label"><span class="title-icon">📝</span> TODO.md — Welcome</div>
		<div class="window-controls" aria-hidden="true"><span>_</span><span>□</span><span>×</span></div>
	</div>
	<div class="menu-bar" aria-hidden="true">
		<span><u>F</u>ile</span><span><u>E</u>dit</span><span><u>V</u>iew</span><span><u>H</u>elp</span>
	</div>

	<div class="welcome-content">
		<section class="welcome-copy">
			<h1>TODO<span>.md</span></h1>

		</section>

		<section class="login-panel">
			<div class="panel-heading">
				<div><h2>Sign in</h2></div>
			</div>

			<div class="or-divider"><span>sign in with email</span></div>

			<form method="POST" action="?/signIn" use:enhance class="auth-form">
				<label for="signin-email">Email address</label>
				<input id="signin-email" name="email" type="email" autocomplete="email" required />
				<label for="signin-password">Password</label>
				<input
					id="signin-password"
					name="password"
					type="password"
					autocomplete="current-password"
					required
				/>
				{#if form?.message}
					<p class="form-error" role="alert">{form.message}</p>
				{/if}
				<button class="retro-button primary-button" type="submit">Sign in <span>→</span></button>
			</form>

			<details class="register-details">
				<summary>New here? Create an account</summary>
				<form method="POST" action="?/signUp" use:enhance class="auth-form register-form">
					<label for="signup-name">Your name</label>
					<input id="signup-name" name="name" autocomplete="name" required />
					<label for="signup-email">Email address</label>
					<input id="signup-email" name="email" type="email" autocomplete="email" required />
					<label for="signup-password">Password (8+ characters)</label>
					<input
						id="signup-password"
						name="password"
						type="password"
						autocomplete="new-password"
						minlength="8"
						required
					/>
					<button class="retro-button primary-button" type="submit">Create account</button>
				</form>
			</details>
		</section>
	</div>

	<div class="window-status"><span>Ready</span><span>TODO.md v1.0</span></div>
</main>

<style>
	:global(.window) {
		width: min(940px, calc(100vw - 42px));
		margin: 0 auto;
		border: 2px solid;
		border-color: #fff #404040 #404040 #fff;
		background: #c0c0c0;
		box-shadow:
			1px 1px #000,
			3px 3px #0008;
	}

	:global(.titlebar) {
		display: flex;
		height: 31px;
		align-items: center;
		justify-content: space-between;
		padding: 2px 4px 2px 6px;
		background: #000080;
		color: #fff;
		font-weight: 700;
	}

	:global(.titlebar-label) {
		display: flex;
		align-items: center;
		gap: 7px;
	}

	:global(.title-icon) {
		font-size: 15px;
	}

	:global(.window-controls) {
		display: flex;
		gap: 3px;
	}

	:global(.window-controls span) {
		display: grid;
		width: 22px;
		height: 21px;
		place-items: center;
		border: 2px outset #ddd;
		background: #c0c0c0;
		color: #111;
		font-size: 13px;
		line-height: 1;
	}

	:global(.menu-bar) {
		display: flex;
		height: 28px;
		align-items: center;
		gap: 20px;
		padding: 0 10px;
		border-bottom: 1px solid #808080;
		background: #c0c0c0;
		font-size: 12px;
	}

	:global(.welcome-content) {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(310px, 0.86fr);
		gap: 44px;
		padding: 45px 48px 39px;
	}

	:global(.welcome-copy) {
		align-self: center;
	}

	:global(.app-logo) {
		display: grid;
		width: 58px;
		height: 58px;
		place-items: center;
		margin-bottom: 27px;
		border: 3px outset #f3f3f3;
		background: #000080;
		color: white;
		font-size: 33px;
		font-weight: 700;
		text-shadow: 2px 2px #000;
	}

	:global(.overline) {
		margin: 0 0 8px;
		color: #464646;
		font-size: 10px;
		font-weight: 700;
		letter-spacing: 0.11em;
	}

	:global(.welcome-copy h1) {
		margin: 0;
		color: #000080;
		font-size: clamp(42px, 6vw, 66px);
		font-weight: 700;
		letter-spacing: -0.07em;
		line-height: 1;
	}

	:global(.welcome-copy h1 span) {
		color: #111;
	}

	:global(.welcome-description) {
		max-width: 375px;
		margin: 19px 0 24px;
		color: #333;
		font-size: 15px;
		line-height: 1.65;
	}

	:global(.feature-list) {
		display: grid;
		gap: 10px;
		color: #262626;
		font-size: 12px;
	}

	:global(.feature-list p) {
		display: flex;
		align-items: center;
		gap: 9px;
		margin: 0;
	}

	:global(.feature-list p span) {
		display: grid;
		width: 17px;
		height: 17px;
		place-items: center;
		border: 1px inset #fff;
		background: #fff;
		color: #000080;
		font-size: 11px;
		font-weight: 700;
	}

	:global(.login-panel) {
		padding: 22px;
		border: 2px inset #eee;
		background: #d4d0c8;
	}

	:global(.panel-heading) {
		display: flex;
		align-items: center;
		gap: 12px;
		margin-bottom: 18px;
	}

	:global(.panel-heading-icon) {
		display: grid;
		width: 38px;
		height: 38px;
		place-items: center;
		border: 2px outset #eee;
		background: #c0c0c0;
		font-size: 18px;
	}

	:global(.panel-heading h2) {
		margin: 0;
		font-size: 18px;
	}

	:global(.panel-heading p) {
		margin: 4px 0 0;
		color: #444;
		font-size: 11px;
	}

	:global(.retro-button) {
		display: flex;
		min-height: 36px;
		align-items: center;
		justify-content: center;
		gap: 9px;
		padding: 0 12px;
		border: 2px outset #eee;
		background: #c0c0c0;
		color: #111;
		cursor: pointer;
		font-size: 12px;
		font-weight: 700;
	}

	:global(.retro-button:active:not(:disabled)) {
		border-style: inset;
	}

	:global(.retro-button:disabled) {
		cursor: wait;
		opacity: 0.7;
	}

	:global(.auth0-button) {
		width: 100%;
		background: #f0f0f0;
	}

	:global(.auth0-mark) {
		display: grid;
		width: 21px;
		height: 21px;
		place-items: center;
		border-radius: 50%;
		background: #eb5424;
		color: white;
		font-size: 17px;
		font-weight: 700;
	}

	:global(.sso-note) {
		margin: 0;
		color: #444;
		font-size: 11px;
		line-height: 1.5;
	}

	:global(.or-divider) {
		display: flex;
		align-items: center;
		gap: 9px;
		margin: 16px 0;
		color: #555;
		font-size: 10px;
		text-align: center;
	}

	:global(.or-divider::before),
	:global(.or-divider::after) {
		height: 1px;
		flex: 1;
		background: #999;
		content: '';
	}

	:global(.auth-form) {
		display: grid;
		gap: 7px;
	}

	:global(.auth-form label) {
		margin-top: 3px;
		font-size: 11px;
		font-weight: 700;
	}

	:global(.auth-form input) {
		width: 100%;
		height: 31px;
		padding: 4px 7px;
		border: 2px inset #eee;
		border-radius: 0;
		background: #fff;
		color: #111;
	}

	:global(.primary-button) {
		margin-top: 7px;
		background: #000080;
		color: #fff;
	}

	:global(.primary-button span) {
		font-size: 17px;
		line-height: 0.8;
	}

	:global(.form-error) {
		margin: 4px 0;
		color: #a00000;
		font-size: 11px;
		line-height: 1.4;
	}

	:global(.register-details) {
		margin-top: 17px;
		padding-top: 13px;
		border-top: 1px solid #999;
		font-size: 11px;
	}

	:global(.register-details summary) {
		color: #000080;
		cursor: pointer;
		font-weight: 700;
	}

	:global(.register-form) {
		margin-top: 12px;
	}

	:global(.privacy-note) {
		margin: 17px 0 0;
		padding-top: 11px;
		border-top: 1px solid #aaa;
		color: #444;
		font-size: 10px;
		text-align: center;
	}

	:global(.window-status) {
		display: flex;
		height: 25px;
		align-items: center;
		justify-content: space-between;
		padding: 0 7px;
		border-top: 1px solid #808080;
		color: #444;
		font-size: 10px;
	}

	@media (max-width: 720px) {
		:global(.window) {
			width: min(520px, calc(100vw - 24px));
		}

		:global(.welcome-content) {
			grid-template-columns: 1fr;
			gap: 30px;
			padding: 30px 24px;
		}

		:global(.welcome-copy) {
			text-align: center;
		}

		:global(.app-logo) {
			margin: 0 auto 18px;
		}

		:global(.welcome-description) {
			margin-right: auto;
			margin-left: auto;
		}

		:global(.feature-list) {
			width: fit-content;
			margin: 0 auto;
			text-align: left;
		}
	}

	@media (max-width: 420px) {
		:global(.welcome-content) {
			padding: 25px 16px;
		}

		:global(.login-panel) {
			padding: 16px;
		}

		:global(.menu-bar) {
			gap: 15px;
		}
	}
</style>
