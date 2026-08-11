import{n as e,t}from"./stepControlStyles.45Avl_m6.js";import{n,r,t as i}from"./badgeStyles.Cpre6BPF.js";var a=i+t+`
.tx-root { margin: 1.75rem 0; }

/* margin-top is zero for the reason cw-frame's comment gives: the injected
   stylesheet is a preceding sibling and Starlight's flow rule does not exempt
   style, so this box was taking the content gap it never asked for. Recorded at
   ticket 13 and left; fixed at ticket 20, when a sitewide sweep found the same
   fault on wt-frame as well. */
.tx-frame {
	margin-top: 0;
	border: 1px solid var(--sl-color-gray-5);
	border-radius: 0.7rem;
	overflow: hidden;
	background: var(--sl-color-bg-sidebar);
}

/* The five legs, on every beat, with the one being shown marked. Orientation
   rather than progress: a rail that only drew the legs already walked would answer
   a question the reader is not asking. */
.tx-rail {
	display: flex;
	flex-wrap: wrap;
	gap: 0.35rem;
	margin: 0;
	padding: 0.6rem 1rem;
	border-bottom: 1px solid var(--sl-color-gray-5);
	background: var(--sl-color-bg-nav);
	list-style: none;
	font-size: var(--sl-text-xs);
}

.tx-leg {
	margin-top: 0;
	border: 1px solid var(--sl-color-gray-5);
	border-radius: 999px;
	padding: 0.05rem 0.6em;
	color: var(--sl-color-gray-3);
}

.tx-leg[data-current='true'] {
	border-color: var(--sl-color-text-accent);
	color: var(--sl-color-white);
	font-weight: 600;
}

.tx-band {
	margin-top: 0;
	padding: 0.85rem 1rem 1rem;
	border-bottom: 1px solid var(--sl-color-gray-5);
}

.tx-chip {
	display: inline-block;
	margin-top: 0;
	border: 1px solid var(--sl-color-gray-4);
	border-radius: 999px;
	padding: 0.05rem 0.6em;
	color: var(--sl-color-gray-2);
	font-size: var(--sl-text-xs);
}

.tx-band-title { margin: 0.45rem 0 0; font-size: var(--sl-text-lg); font-weight: 600; }
.tx-band-text { margin: 0.3rem 0 0; font-size: var(--sl-text-sm); }

/* The controls a reader operates, and they are above everything that changes size.

   Two rows, and that is a measured decision rather than a look. Advance labels name
   what the actor does, so they are different lengths, so an advance sharing a row
   with the undo button pushes it sideways on every beat: the first cut of this
   island moved it 12px between the first two beats and the placement test caught
   it. On its own row the advance grows rightward from a corner that stays put and
   the row underneath never moves at all. */
.tx-controls {
	display: flex;
	flex-direction: column;
	gap: 0.6rem;
	margin-top: 0;
	padding: 0.7rem 1rem;
	border-bottom: 1px solid var(--sl-color-gray-5);
	background: var(--sl-color-bg-nav);
	font-size: var(--sl-text-xs);
}

.tx-controls-primary { margin-top: 0; }

.tx-controls-row {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 0.9rem;
	margin-top: 0;
}

.tx-controls-row > * { margin-top: 0; }

/* The same colours and the same weight as the stage's advance, because it is the same
   thing to a reader and two primary buttons that do not match read as two different
   kinds of control. It does not breathe: the stage's attract animation is there
   because that button moved around the floor before ticket 05a and readers lost it,
   and this one is in a row of its own at the top of the frame. */
.tx-action {
	margin-top: 0;
	border: 1px solid var(--sl-color-accent);
	border-radius: 0.5rem;
	background: var(--sl-color-accent);
	padding: 0.4rem 0.8rem;
	color: var(--sl-color-black);
	font: inherit;
	font-size: var(--sl-text-sm);
	font-weight: 600;
	text-align: left;
	cursor: pointer;
}

.tx-action:hover { filter: brightness(1.08); }
.tx-action:focus-visible { outline: 2px solid var(--sl-color-accent-high); outline-offset: 2px; }

.tx-body { margin-top: 0; padding: 1rem; }

.tx-message { margin: 0; }
.tx-message + .tx-message { margin-top: 0.8rem; }

.tx-message-label { margin-top: 0; color: var(--sl-color-gray-2); font-size: var(--sl-text-xs); }

/* The bytes. Wrapped rather than scrolled, and never truncated: a page teaching
   somebody to recognise this traffic cannot show them most of it. */
.tx-bytes {
	margin-top: 0.3rem;
	border: 1px solid var(--sl-color-gray-5);
	border-radius: 0.35rem;
	background: var(--sl-color-gray-6);
	padding: 0.6rem 0.7rem;
	color: var(--sl-color-white);
	font-family: var(--sl-font-mono);
	font-size: var(--sl-text-xs);
	line-height: 1.5;
	white-space: pre-wrap;
	overflow-wrap: anywhere;
}

/* A decoded token never went over a wire, so it does not look like the thing that
   did. The dashed edge is the whole of the difference and it is deliberate. */
.tx-bytes[data-kind='decoded'] { border-style: dashed; }

.tx-notes {
	margin-top: 1rem;
	padding: 0;
	list-style: none;
	display: grid;
	gap: 0.7rem;
}

.tx-note {
	margin-top: 0;
	border-left: 3px solid var(--sl-color-gray-5);
	padding-left: 0.7rem;
	font-size: var(--sl-text-sm);
}

.tx-note-field {
	margin: 0;
	font-family: var(--sl-font-mono);
	font-size: var(--sl-text-xs);
	color: var(--sl-color-white);
}

.tx-note-cite { margin-left: 0.5rem; color: var(--sl-color-gray-3); font-family: var(--sl-font); }
.tx-note-text { margin: 0.2rem 0 0; }
`,o=r();function s({steps:t,legs:r,speakers:i,restartLabel:s,label:c}){let l=e(t),u=l.step,d=u.action!==void 0;return(0,o.jsxs)(`div`,{className:`tx-root`,role:`group`,"aria-label":c,children:[(0,o.jsx)(`style`,{children:a}),(0,o.jsxs)(`div`,{className:`tx-frame`,children:[(0,o.jsx)(`ol`,{className:`tx-rail`,"aria-label":`The five legs of the flow`,children:r.map(e=>(0,o.jsx)(`li`,{className:`tx-leg`,"data-leg":e.key,"data-current":e.key===u.leg,"aria-current":e.key===u.leg?`step`:void 0,children:e.label},e.key))}),(0,o.jsxs)(`div`,{className:`tx-band`,"aria-live":`polite`,"aria-atomic":`true`,children:[(0,o.jsx)(`span`,{className:`tx-chip`,children:i[u.from]}),(0,o.jsx)(`p`,{className:`tx-band-title`,children:u.title}),(0,o.jsx)(`p`,{className:`tx-band-text`,children:u.narration})]}),(0,o.jsxs)(`div`,{className:`tx-controls`,children:[(0,o.jsx)(`div`,{className:`tx-controls-primary`,children:(0,o.jsx)(`button`,{type:`button`,className:`tx-action`,onClick:d?l.next:l.reset,children:u.action?.label??s})}),(0,o.jsxs)(`div`,{className:`tx-controls-row`,children:[(0,o.jsx)(`button`,{type:`button`,className:`wt-undo`,onClick:l.back,disabled:l.atStart,children:`Undo that step`}),(0,o.jsx)(n,{grade:`scripted`}),(0,o.jsxs)(`p`,{className:`wt-count`,children:[`Step `,l.index+1,` of `,l.count]})]})]}),(0,o.jsxs)(`div`,{className:`tx-body`,children:[u.blocks.map(e=>(0,o.jsxs)(`figure`,{className:`tx-message`,children:[(0,o.jsx)(`figcaption`,{className:`tx-message-label`,children:e.label}),(0,o.jsx)(`pre`,{className:`tx-bytes`,"data-kind":e.kind,children:e.body})]},e.label)),(0,o.jsx)(`ul`,{className:`tx-notes`,children:u.notes.map(e=>(0,o.jsxs)(`li`,{className:`tx-note`,children:[(0,o.jsxs)(`p`,{className:`tx-note-field`,children:[e.field,(0,o.jsx)(`span`,{className:`tx-note-cite`,children:e.cite})]}),(0,o.jsx)(`p`,{className:`tx-note-text`,children:e.note})]},e.field))})]})]})]})}export{s as TranscriptWalk,s as default};