import{t as e}from"./badgeStyles.Cpre6BPF.js";var t=e+`
.pg-root {
	margin-top: 1.5rem;
	border: 1px solid var(--sl-color-gray-5);
	border-radius: 0.5rem;
	padding: 1rem;
	background: var(--sl-color-black);
}

.pg-lede {
	margin-top: 0;
}

.pg-issue {
	margin-top: 0.75rem;
	font: inherit;
	font-weight: 600;
	color: var(--sl-color-black);
	background: var(--sl-color-text-accent);
	border: 1px solid var(--sl-color-text-accent);
	border-radius: 0.3rem;
	padding: 0.45rem 1rem;
	cursor: pointer;
}

.pg-issue:disabled {
	cursor: progress;
	opacity: 0.6;
}

.pg-panel {
	margin-top: 1.25rem;
	border-top: 1px solid var(--sl-color-gray-5);
	padding-top: 1rem;
}

.pg-panel h3 {
	margin-top: 0;
	font-size: var(--sl-text-lg);
}

.pg-panel p {
	margin-top: 0.5rem;
}

/* Bytes, in every place the page shows bytes. Wrapping rather than scrolling
   because the reader is meant to compare one of these against another one, and a
   string that has to be scrolled sideways cannot be compared to anything. */
.pg-bytes {
	margin-top: 0.4rem;
	font-family: var(--sl-font-mono);
	font-size: var(--sl-text-xs);
	line-height: 1.5;
	white-space: pre-wrap;
	overflow-wrap: anywhere;
	background: var(--sl-color-gray-6);
	border: 1px solid var(--sl-color-gray-5);
	border-radius: 0.25rem;
	padding: 0.4rem 0.55rem;
}

/* The one string the reader is asked to watch across a change. It gets its own
   emphasis because the whole lesson is that it does not move. */
.pg-signature {
	border-color: var(--sl-color-text-accent);
}

.pg-failure {
	margin-top: 0.75rem;
	border-left: 3px solid var(--sl-color-red);
	padding-left: 0.75rem;
	font-weight: 600;
}

.pg-claims,
.pg-digests {
	margin-top: 0.75rem;
	padding-left: 0;
	list-style: none;
}

.pg-claim {
	margin-top: 0.75rem;
	border: 1px solid var(--sl-color-gray-5);
	border-radius: 0.35rem;
	padding: 0.6rem 0.75rem;
}

/* A dropped claim dims rather than disappearing. A row that vanished would move
   every control beneath it, on the one page whose lesson is that dropping a claim
   changes nothing except what is sent. */
.pg-claim[data-kept='false'] {
	opacity: 0.55;
}

.pg-keep {
	margin-top: 0;
	display: flex;
	align-items: center;
	gap: 0.5rem;
	font-weight: 600;
	cursor: pointer;
}

.pg-keep input {
	margin-top: 0;
	width: 1rem;
	height: 1rem;
	cursor: pointer;
}

.pg-claim-note {
	margin-top: 0.5rem;
	font-size: var(--sl-text-sm);
	color: var(--sl-color-gray-2);
}

.pg-digests li {
	margin-top: 0.35rem;
}

.pg-tally {
	margin-top: 0.6rem;
	font-weight: 600;
}

.pg-badge-row {
	margin-top: 1rem;
	display: flex;
	justify-content: flex-end;
	font-size: var(--sl-text-xs);
}
`;export{t};