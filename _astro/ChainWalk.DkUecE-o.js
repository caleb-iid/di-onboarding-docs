import{n as e,t}from"./stepControlStyles.45Avl_m6.js";import{n,r,t as i}from"./badgeStyles.Cpre6BPF.js";var a=i+t+`
.cw-root { margin: 1.75rem 0; }

/* margin-top on the frame, and it is not tidying. The island injects its
   stylesheet as a style element inside cw-root, so the frame has a preceding
   sibling, and Starlight's adjacent-sibling rule does not exempt style: it was
   silently taking 24px above the frame. Page 8's tx-frame still carries that gap,
   which is where this was found. */
.cw-frame {
	margin-top: 0;
	border: 1px solid var(--sl-color-gray-5);
	border-radius: 0.7rem;
	overflow: hidden;
	background: var(--sl-color-bg-sidebar);
}

/* The invitation. Page 9 is the only page on this site that owes one, because it
   carries the only driven diagram and introduces the pattern cold. */
.cw-hint {
	margin: 0;
	padding: 0.7rem 1rem;
	border-bottom: 1px solid var(--sl-color-gray-5);
	background: var(--sl-color-bg-nav);
	color: var(--sl-color-gray-2);
	font-size: var(--sl-text-xs);
}

.cw-figure { margin: 0; padding: 1rem 1rem 0.4rem; }

/* Starlight's reset sets svg display block, so text-align on the figure never
   reaches the drawing and only the drawing's own auto margins can centre it. Third
   asset on this site to need the rule, exactly as content spec section 4 predicted. */
.cw-drawing {
	display: block;
	margin: 0 auto;
	width: min(100%, 30rem);
	height: auto;
}

/* Text is painted, never outlined. Setting stroke on the part groups is what lets
   one declaration colour a box and the line beside it together, and a label caught
   by that would be drawn twice. */
.cw-drawing text {
	stroke: none;
	fill: currentColor;
	font-family: var(--sl-font);
}

.cw-node-label { font-size: 17px; font-weight: 600; }
.cw-link-label { font-size: 14px; }
.cw-zone-label { font-size: 13px; fill: var(--sl-color-gray-3); }

/* The two enclosures. Not driven, because which side of the wire a certificate
   arrives on does not change as the reader walks: it is the standing spatial fact
   the drawing exists to make, and the trust anchor is on the wallet's side of it on
   every beat. */
.cw-zone {
	fill: none;
	stroke: var(--sl-color-gray-4);
	stroke-width: 1;
	stroke-dasharray: 2 5;
}

.cw-box { fill: var(--sl-color-bg); }
.cw-drawing polygon { fill: currentColor; stroke: none; }

/* One declaration per mark, and the group carries it so the box, the line, the
   arrowhead and the label all move together. */
.cw-part { stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; }

.cw-part[data-mark='pending'] {
	opacity: 0.34;
	stroke-dasharray: 4 4;
}

.cw-part[data-mark='settled'] { opacity: 1; }

.cw-part[data-mark='active'] {
	color: var(--sl-color-accent-high);
	opacity: 1;
	stroke-width: 3;
}

.cw-part[data-mark='active'] .cw-node-label { font-weight: 700; }
.cw-part[data-mark='active'] .cw-box { fill: var(--sl-color-accent-low); }

/* The text equivalent, and a definite height so it cannot move the controls under
   it.

   **8.6rem is measured and not chosen.** Set to zero from a throwaway spec, with
   the band's scrollHeight read on each of the seven beats: five come out at 106px
   and two at 131px, which is a heading of one line plus narration of two lines or
   of three. The box is set just above the taller measurement, which is page 11's
   ruling on its own reserved note rather than the stage's rule of two lines of
   headroom: the stage is guarding against a panel appearing, and this is guarding
   against one more line of a budgeted sentence.

   A reworded beat that grows past it fails the placement test and the frame height
   test, and neither of them names the wording or this rule, so **shorten the
   narration rather than raising the number**. The budget is in
   tests/unit/chain-walk.test.ts and it is two sentences and thirty-five words. */
.cw-band {
	margin-top: 0;
	min-height: 8.6rem;
	padding: 0.4rem 1rem 0.9rem;
	border-bottom: 1px solid var(--sl-color-gray-5);
}

.cw-band-title { margin: 0; font-size: var(--sl-text-lg); font-weight: 600; }
.cw-band-text { margin: 0.3rem 0 0; font-size: var(--sl-text-sm); }

/* The controls, last in the frame, so nothing below them exists to push them.
   Two rows, and that is page 8's measurement rather than a look: advance labels
   name what the actor does, so they are different lengths, so an advance sharing a
   row with the undo button pushes it sideways on every beat. */
.cw-controls {
	display: flex;
	flex-direction: column;
	gap: 0.6rem;
	margin-top: 0;
	padding: 0.7rem 1rem;
	background: var(--sl-color-bg-nav);
	font-size: var(--sl-text-xs);
}

.cw-controls-primary { margin-top: 0; }

.cw-controls-row {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 0.9rem;
	margin-top: 0;
}

.cw-controls-row > * { margin-top: 0; }

/* The same colours and the same weight as the stage's advance and page 8's,
   because it is the same thing to a reader. It does not breathe: the stage's
   attract animation exists because that button moved around the floor before
   ticket 05a and readers lost it, and this one never moves at all. */
.cw-action {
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

.cw-action:hover { filter: brightness(1.08); }
.cw-action:focus-visible { outline: 2px solid var(--sl-color-accent-high); outline-offset: 2px; }
`,o=r();function s({steps:t,hint:r,restartLabel:i,label:s,figureLabel:c}){let l=e(t),u=l.step,d=e=>u.active.includes(e)?`active`:u.settled.includes(e)?`settled`:`pending`,f=e=>({className:`cw-part`,"data-part":e,"data-mark":d(e)}),p=u.action!==void 0;return(0,o.jsxs)(`div`,{className:`cw-root`,role:`group`,"aria-label":s,children:[(0,o.jsx)(`style`,{children:a}),(0,o.jsxs)(`div`,{className:`cw-frame`,children:[(0,o.jsx)(`p`,{className:`cw-hint`,children:r}),(0,o.jsx)(`figure`,{className:`cw-figure`,children:(0,o.jsxs)(`svg`,{className:`cw-drawing`,viewBox:`0 0 640 500`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":c,children:[(0,o.jsx)(`rect`,{className:`cw-zone`,x:`90`,y:`8`,width:`460`,height:`104`,rx:`14`}),(0,o.jsx)(`text`,{className:`cw-zone-label`,x:`104`,y:`28`,children:`already in the wallet`}),(0,o.jsx)(`rect`,{className:`cw-zone`,x:`90`,y:`152`,width:`460`,height:`336`,rx:`14`}),(0,o.jsx)(`text`,{className:`cw-zone-label`,x:`104`,y:`478`,children:`came over the wire`}),(0,o.jsxs)(`g`,{...f(`anchor`),children:[(0,o.jsx)(`rect`,{className:`cw-box`,x:`170`,y:`38`,width:`300`,height:`54`,rx:`9`}),(0,o.jsx)(`text`,{className:`cw-node-label`,x:`320`,y:`71`,textAnchor:`middle`,children:`a trust anchor`})]}),(0,o.jsxs)(`g`,{...f(`intermediate-issuer`),children:[(0,o.jsx)(`line`,{x1:`320`,y1:`166`,x2:`320`,y2:`124`}),(0,o.jsx)(`polygon`,{points:`320,114 314,126 326,126`}),(0,o.jsx)(`text`,{className:`cw-link-label`,x:`334`,y:`149`,textAnchor:`start`,children:`signed by`})]}),(0,o.jsxs)(`g`,{...f(`intermediate`),children:[(0,o.jsx)(`rect`,{className:`cw-box`,x:`170`,y:`176`,width:`300`,height:`54`,rx:`9`}),(0,o.jsx)(`text`,{className:`cw-node-label`,x:`320`,y:`209`,textAnchor:`middle`,children:`an intermediate certificate`})]}),(0,o.jsxs)(`g`,{...f(`leaf-issuer`),children:[(0,o.jsx)(`line`,{x1:`320`,y1:`290`,x2:`320`,y2:`248`}),(0,o.jsx)(`polygon`,{points:`320,238 314,250 326,250`}),(0,o.jsx)(`text`,{className:`cw-link-label`,x:`334`,y:`273`,textAnchor:`start`,children:`signed by`})]}),(0,o.jsxs)(`g`,{...f(`leaf`),children:[(0,o.jsx)(`rect`,{className:`cw-box`,x:`170`,y:`290`,width:`300`,height:`54`,rx:`9`}),(0,o.jsx)(`text`,{className:`cw-node-label`,x:`320`,y:`323`,textAnchor:`middle`,children:`the certificate in the request`})]}),(0,o.jsxs)(`g`,{...f(`identifier`),children:[(0,o.jsx)(`line`,{x1:`250`,y1:`398`,x2:`250`,y2:`360`}),(0,o.jsx)(`polygon`,{points:`250,350 244,362 256,362`}),(0,o.jsx)(`text`,{className:`cw-link-label`,x:`240`,y:`381`,textAnchor:`end`,children:`identifier`})]}),(0,o.jsxs)(`g`,{...f(`signature`),children:[(0,o.jsx)(`line`,{x1:`390`,y1:`350`,x2:`390`,y2:`388`}),(0,o.jsx)(`polygon`,{points:`390,398 384,386 396,386`}),(0,o.jsx)(`text`,{className:`cw-link-label`,x:`400`,y:`381`,textAnchor:`start`,children:`signature`})]}),(0,o.jsxs)(`g`,{...f(`request`),children:[(0,o.jsx)(`rect`,{className:`cw-box`,x:`170`,y:`404`,width:`300`,height:`54`,rx:`9`}),(0,o.jsx)(`text`,{className:`cw-node-label`,x:`320`,y:`437`,textAnchor:`middle`,children:`the signed request`})]})]})}),(0,o.jsxs)(`div`,{className:`cw-band`,"aria-live":`polite`,"aria-atomic":`true`,children:[(0,o.jsx)(`p`,{className:`cw-band-title`,children:u.title}),(0,o.jsx)(`p`,{className:`cw-band-text`,children:u.narration})]}),(0,o.jsxs)(`div`,{className:`cw-controls`,children:[(0,o.jsx)(`div`,{className:`cw-controls-primary`,children:(0,o.jsx)(`button`,{type:`button`,className:`cw-action`,onClick:p?l.next:l.reset,children:u.action?.label??i})}),(0,o.jsxs)(`div`,{className:`cw-controls-row`,children:[(0,o.jsx)(`button`,{type:`button`,className:`wt-undo`,onClick:l.back,disabled:l.atStart,children:`Undo that step`}),(0,o.jsx)(n,{grade:`scripted`}),(0,o.jsxs)(`p`,{className:`wt-count`,children:[`Step `,l.index+1,` of `,l.count]})]})]})]})]})}export{s as ChainWalk,s as default};