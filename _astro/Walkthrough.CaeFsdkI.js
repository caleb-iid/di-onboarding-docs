import{t as e}from"./react.CyOsqXVf.js";import{n as t,t as n}from"./stepControlStyles.45Avl_m6.js";import{n as r,r as i,t as a}from"./badgeStyles.Cpre6BPF.js";import{a as o,n as s,t as c}from"./national-id-credential.BpdMrnoS.js";var l=e(),u=i();function d({heading:e,tone:t,children:n}){return(0,u.jsxs)(`section`,{className:`wt-panel`,"data-tone":t,children:[(0,u.jsx)(`p`,{className:`wt-panel-heading`,children:e}),n]})}function f({spec:e,typed:t,onType:n,field:r}){let i=(0,l.useId)(),a=`${i}-hint`,o=t===e.expects,s=t.length>0&&!e.expects.startsWith(t);return(0,u.jsxs)(d,{heading:e.heading,tone:`ask`,children:[(0,u.jsx)(`label`,{className:`wt-entry-label`,htmlFor:i,children:e.label}),(0,u.jsx)(`input`,{id:i,ref:r,className:`wt-entry-field`,type:`text`,inputMode:`numeric`,autoComplete:`one-time-code`,maxLength:e.expects.length,value:t,"aria-describedby":a,onChange:e=>n(e.target.value)}),(0,u.jsx)(`p`,{className:`wt-entry-hint`,id:a,"data-state":o?`right`:s?`wrong`:`waiting`,"aria-live":`polite`,children:o?e.hintWhenRight:s?e.hintWhenWrong:e.hint})]})}var p=`${o.slice(0,20)}...`;function m({kept:e,crossed:t,travel:n}){let r=e!==void 0,i=r?c.filter(t=>e.includes(t)):c;return(0,u.jsxs)(`div`,{className:`wt-card`,"data-crossed":t?`true`:`false`,"data-form":r?`compact`:`full`,"data-travel":n,children:[(0,u.jsx)(`p`,{className:`wt-card-title`,children:`National identity credential`}),(0,u.jsx)(`dl`,{className:`wt-card-claims`,children:i.map(e=>(0,u.jsxs)(`div`,{className:`wt-card-claim`,children:[(0,u.jsx)(`dt`,{children:s[e].label}),(0,u.jsx)(`dd`,{children:s[e].display})]},e))}),(0,u.jsxs)(`p`,{className:`wt-card-signature`,children:[`issuer signature, never changes: `,(0,u.jsx)(`span`,{children:p})]})]})}var h=`button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])`;function g({panel:e,title:t,onAction:n,onDismiss:r}){let i=(0,l.useRef)(null);return(0,l.useEffect)(()=>{i.current?.focus()},[]),(0,u.jsx)(`div`,{className:`wt-overlay`,role:`presentation`,children:(0,u.jsxs)(`div`,{className:`wt-overlay-panel`,ref:i,role:`dialog`,"aria-modal":`true`,"aria-label":t,tabIndex:-1,onKeyDown:e=>{if(e.key===`Escape`){e.stopPropagation(),r();return}if(e.key!==`Tab`)return;let t=i.current;if(!t)return;let n=Array.from(t.querySelectorAll(h));if(n.length===0){e.preventDefault(),t.focus();return}let a=n[0],o=n[n.length-1],s=document.activeElement;e.shiftKey&&(s===a||s===t)?(e.preventDefault(),o.focus()):!e.shiftKey&&s===o&&(e.preventDefault(),a.focus())},children:[(0,u.jsx)(`p`,{className:`wt-overlay-title`,children:t}),(0,u.jsx)(`p`,{className:`wt-overlay-heading`,children:e.learnedHeading}),(0,u.jsx)(`ul`,{className:`wt-overlay-list`,children:e.learned.map(e=>(0,u.jsx)(`li`,{children:e},e))}),e.notLearned.length>0&&(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(`p`,{className:`wt-overlay-heading`,children:e.notLearnedHeading}),(0,u.jsx)(`ul`,{className:`wt-overlay-list wt-overlay-never`,children:e.notLearned.map(e=>(0,u.jsx)(`li`,{children:e},e))})]}),e.note&&(0,u.jsx)(`p`,{className:`wt-overlay-note`,children:e.note}),(0,u.jsx)(`div`,{className:`wt-overlay-actions`,children:e.actions.map(e=>(0,u.jsx)(`button`,{type:`button`,className:`wt-action`,onClick:()=>n(e.kind),children:e.label},e.kind))})]})})}var _=4;function v(e){let t=[];for(let[n,r]of e.entries()){let e=0;for(;e<r.length;){if(r[e]!==`1`){e+=1;continue}let i=1;for(;r[e+i]===`1`;)i+=1;t.push(`M${e+_} ${n+_}h${i}v1h-${i}z`),e+=i}}return t.join(``)}function y({code:e}){let t=e.matrix.length+8;return(0,u.jsxs)(`figure`,{className:`wt-code`,role:`img`,"aria-label":e.caption,children:[(0,u.jsxs)(`svg`,{viewBox:`0 0 ${t} ${t}`,"aria-hidden":`true`,shapeRendering:`crispEdges`,children:[(0,u.jsx)(`rect`,{x:`0`,y:`0`,width:t,height:t,fill:`#ffffff`}),(0,u.jsx)(`path`,{d:v(e.matrix),fill:`#000000`})]}),(0,u.jsx)(`figcaption`,{className:`wt-code-caption`,children:e.caption})]})}var b=a+n+`
.wt-root { margin: 1.75rem 0; }

/* One bordered box. The narration lives inside its top edge, not above it: the
   fix for "the words did not look like they belonged to the picture".

   margin-top is zero and it is not tidying. The island injects its stylesheet as
   a style element inside wt-root, so the frame has a preceding sibling, and
   Starlight's adjacent-sibling rule does not exempt style: it was silently taking
   the content gap above the frame. Found sitewide at ticket 20, on the same day as
   the same fault on tx-frame; cw-frame had been fixed alone at ticket 13. The
   outer spacing belongs to wt-root, which already declares it. */
.wt-frame {
	margin-top: 0;
	border: 1px solid var(--sl-color-gray-5);
	border-radius: 0.7rem;
	overflow: hidden;
	background: var(--sl-color-bg-sidebar);
}

.wt-band {
	position: relative;
	padding: 0.85rem 1rem 1.1rem;
	border-bottom: 1px solid var(--sl-color-gray-5);
	background: var(--sl-color-bg-nav);
}

/* The chip carries the same figure and label as the lit post, so the sentence
   and the picture cannot disagree about who is moving. */
.wt-chip {
	display: inline-flex;
	align-items: center;
	gap: 0.35rem;
	border-radius: 999px;
	background: var(--sl-color-accent-low);
	padding: 0.05rem 0.6em;
	color: var(--sl-color-accent-high);
	font-size: var(--sl-text-xs);
	font-weight: 600;
}

.wt-band-title { margin: 0.4rem 0 0.15rem; font-size: var(--sl-text-lg); font-weight: 600; }
.wt-band-text { margin: 0; }

/* The tail slides to the acting half, so the paragraph literally points at the
   figure it is talking about and moves as the reader clicks. This is the cheap
   change that did the work; keep it. */
.wt-tail {
	position: absolute;
	bottom: -0.5rem;
	width: 0.95rem;
	height: 0.95rem;
	transform: rotate(45deg);
	border-right: 1px solid var(--sl-color-gray-5);
	border-bottom: 1px solid var(--sl-color-gray-5);
	background: var(--sl-color-bg-nav);
	transition: left 0.45s ease;
}

.wt-band[data-acting='left'] .wt-tail { left: 25%; }
.wt-band[data-acting='right'] .wt-tail { left: 75%; }

.wt-stage {
	--stage-w: min(15.5rem, 42cqw);
	--stage-travel: calc(-100cqw + var(--stage-w));
	--stage-pad: 0.9rem;
	/* The reserved slot in the floor, and the button that goes in it. Written as
	   tokens because the floor's height and the button's height have to agree: the
	   slot is what stops the row collapsing, and if it were shorter than the button
	   the row would grow on the beats that have one. */
	--stage-slot-h: 2.75rem;
	--stage-action-w: min(100%, 18rem);
	container-type: inline-size;
	display: grid;
	grid-template-columns: 1fr 1fr;
	grid-template-rows: auto 1fr auto;
	gap: 0.9rem;
	padding: var(--stage-pad);
	/* Rule 6, and the one number on this stage that had to be measured rather than
	   reasoned about. It is the height of the tallest beat in the script that is
	   running, plus about two lines of headroom for a machine whose fonts wrap that
	   beat differently.

	   **It is per page, and it stopped being one global number at ticket 07.** The
	   value comes from the minHeight prop, which each call site passes and which
	   arrives here as --stage-min-h. It has to be per page because the tallest beat of
	   one script is nothing like the tallest beat of another: page 2's till checklist
	   is 659px and page 3's emptiest beat is under 300px, so a single token is either
	   too short for one page, which brings the jumping back, or most of a screenful of
	   dead space on the other. The literal below is the fallback for a call site that
	   forgets, and it is page 2's number because page 2 was first. Both shipped pages
	   pass the prop, so the fallback is never the value in use.

	   How to measure it. Set this to 0 from a throwaway spec inside the project, walk
	   the beats and read scrollHeight on each, then set the page's prop above the
	   largest with about two lines of headroom.

	   Measured this way at tickets 06 and 07, and **the number has moved on every pass
	   so far, so do not trust this paragraph**. Ticket 05a recorded 634px for page 2's
	   tallest beat, ticket 06 measured the same beat on the same nominal viewport at
	   659px, and ticket 07 measured it at 627px because ticket 07 zeroed forty-eight
	   pixels of Starlight content gap that the stage's own children had been carrying.

	   As of ticket 07, on Playwright's desktop viewport: page 2's tallest beat is the
	   till's checklist at 627px, its landing beat is 600px, and the tallest beat of
	   either replay branch is its fork at 524px. Page 2 keeps 44rem, which is 704px,
	   because a token comfortably above the measurement costs only dead space and
	   lowering a shipped page's floor by thirty pixels is not worth a regression risk.
	   Page 3's tallest beat is its delivery beat at 566px and it passes 38rem, which is
	   608px.

	   Two things break if the number is too small, and only one of them names itself.
	   walkthrough.spec.ts and issuance.spec.ts measure every beat's height against
	   every other, so a beat that grew past the token fails a test that names none of
	   the things you changed. And the landing overlay spans every row of the stage, so
	   an overlay taller than the token grows the stage on a beat nobody touched. */
	min-height: var(--stage-min-h, 44rem);
}

/* Every child of the stage is placed explicitly, and that is load-bearing rather
   than tidy: rule 5 above. With any one of these left to auto-placement, opening
   the overlay pushed the whole stage down below it, which is exactly the bug that
   turned up the first time this was built. */

/* The travelling card's own row, spanning both columns, so crossing the stage
   never puts it on top of a prop.

   The three margin-top declarations in this block and the one on .wt-floor below are
   the ledger's rule applied to the stage's own children, and they were found by
   measuring page 3's floor rather than by reading the stylesheet. Starlight gives any
   element with a preceding sibling a content gap, and these are siblings, so the
   stage was carrying a content gap above each column and another above the floor on
   top of the grid gap declared here. Forty-eight pixels of stage on every beat of
   every page, and worse than the pixels: the grid gap in this file was not the number
   that decided how far apart the rows sat. */
.wt-lane { grid-row: 1; grid-column: 1 / -1; display: grid; margin-top: 0; }

.wt-col { display: flex; flex-direction: column; gap: 0.7rem; margin-top: 0; }
.wt-col[data-side='left'] { grid-row: 2; grid-column: 1; align-items: flex-start; }
.wt-col[data-side='right'] { grid-row: 2; grid-column: 2; align-items: flex-end; }

/* The floor, and the one slot every advance renders into. Always present and
   always the same height, including on the beat that has no button, so the row it
   sits in does not appear and vanish under the columns as the script moves.

   Three columns rather than a centred flex row, and both of those numbers are
   load-bearing. The middle track is exactly the advance's width, so a control
   placed in it lands in the same box a centred flex child landed in, which is what
   makes the fixed slot survive the arrival of a second control. The forking beat
   puts its primary choice there and its secondary in the right-hand gutter, so the
   button the reader has pressed five times has not moved and the second one is
   beside it rather than under it or inside a panel.

   The row is a definite height rather than a minimum, which is the difference
   between the guarantee holding and nearly holding. A definite track does not grow
   to fit its content, so a secondary label that wraps to two lines cannot make this
   row taller, and a taller row would move the primary a few pixels up as it
   recentred. Two lines fit inside it; anything longer spills into the grid gap
   without moving anything. */
.wt-floor {
	grid-row: 3;
	grid-column: 1 / -1;
	margin-top: 0;
	display: grid;
	grid-template-columns: 1fr var(--stage-action-w) 1fr;
	grid-template-rows: var(--stage-slot-h);
	align-items: center;
	height: var(--stage-slot-h);
}

/* The advance takes the slot's width rather than its label's, so "Begin
   demonstration" and "Present credential to the store" are the same box in the
   same place. The margin is dropped because the slot places it instead. */
.wt-floor .wt-action {
	grid-column: 2;
	width: var(--stage-action-w);
	margin-top: 0;
	text-align: center;
}

/* The secondary way out of a fork: the greedy choice on the over-share replay.

   Secondary, never hidden and never discouraged, which is a requirement about the
   thing being taught rather than a visual preference. Nothing in the ecosystem
   refuses a relying party that asks for too much, so a wallet that greyed this out
   or buried it would be teaching a protection that does not exist. It reads as the
   quieter of two real options: the same accent border as the panel that warns, no
   fill, and no attract animation, because the animation is for the control the
   reader is being pointed at.

   It must be allowed to wrap. Its column is a 1fr gutter, and a track whose content
   cannot wrap grows to its content's width and squeezes the middle track, which
   would move the primary choice. Wrapping keeps this column's minimum at one word
   and the primary's box exactly where it was.

   **Its two wrapped lines have to fit inside the primary's own height, and that is
   the difference between a jolt and no jolt.** The gutter is narrow enough that this
   label wraps to two lines, and at ordinary button padding that made it ten pixels
   taller than the advance beside it. The advance is the last thing the stage focuses,
   so the browser scrolls it flush with the bottom of the window, and anything hanging
   below it is then below the fold: reaching this choice, by tab or by pointer,
   scrolled the page ten pixels under the reader on a page whose whole geometry story
   is that nothing moves. Tighter leading and padding put it inside the advance's box.
   Measured, not guessed: 36px against the advance's 38px.

   **The margin-top: 0 below is not tidying either, and it cost a run.** Starlight
   puts a top margin on consecutive children inside sl-markdown-content, and this
   island renders inside that, so anything new on the stage arrives sixteen pixels
   lower than the rules here say and centring in the slot quietly does not happen. Its
   bottom edge then hangs below the advance the browser has just scrolled flush with
   the window, and reaching it scrolls the page. The advance beside it has carried the
   same declaration since ticket 05a for the same reason. */
.wt-floor .wt-choice {
	grid-column: 3;
	justify-self: start;
	min-width: 0;
	max-width: 100%;
	margin-top: 0;
	margin-left: 0.7rem;
	border: 1px solid var(--sl-color-accent);
	border-radius: 0.5rem;
	background: transparent;
	padding: 0.2rem 0.6rem;
	color: var(--sl-color-text);
	font: inherit;
	font-size: 0.72rem;
	line-height: 1.2;
	text-align: center;
	cursor: pointer;
}
.wt-floor .wt-choice:hover { background: var(--sl-color-accent-low); }
.wt-floor .wt-choice:focus-visible {
	outline: 2px solid var(--sl-color-accent-high);
	outline-offset: 2px;
}

.wt-post { width: var(--stage-w); margin-top: auto; text-align: center; }
.wt-post-figure {
	font-size: 2.4rem;
	line-height: 1;
	opacity: 0.6;
	filter: grayscale(0.6);
	transition: opacity 0.25s, filter 0.25s;
}
.wt-post[data-acting='true'] .wt-post-figure { opacity: 1; filter: none; }
.wt-post-label {
	color: var(--sl-color-gray-3);
	font-size: var(--sl-text-xs);
	letter-spacing: 0.05em;
	text-transform: uppercase;
}
.wt-post[data-acting='true'] .wt-post-label { color: var(--sl-color-accent-high); font-weight: 600; }

/* The card rests at its destination edge and starts a whole stage to the left of
   it. Rule 3 above is the only place that distance is written down. */
.wt-card {
	width: var(--stage-w);
	justify-self: end;
	border: 1px solid var(--sl-color-gray-4);
	border-radius: 0.5rem;
	padding: 0.45rem 0.6rem;
	background: var(--sl-color-bg-nav);
	font-size: var(--sl-text-xs);
	transform: translateX(var(--stage-travel));
	transition: transform 0.7s ease;
}
.wt-card[data-crossed='true'] { transform: translateX(0); }

/* The other arm of the same drawing, which is page 3: the credential arrives from
   the issuer on the right into the wallet on the left, and the wallet has not moved.

   Both halves of the flip are here and both are required. The resting edge changes,
   because a card that arrives at the wallet has to come to rest against the wallet's
   own edge, and the sign of the travel changes with it, because a card that started
   on the right and still travelled rightward would leave the stage entirely. The
   distance itself is still the one expression in rule 3 and is not restated: negating
   the token is not the same thing as writing a second literal, and a padding change
   still moves both pages together.

   The two selectors below carry one more attribute than the two above them, so they
   win on specificity rather than on source order, which is what keeps this readable
   if anybody reorders the file. */
.wt-card[data-travel='leftward'] {
	justify-self: start;
	transform: translateX(calc(-1 * var(--stage-travel)));
}
.wt-card[data-travel='leftward'][data-crossed='true'] { transform: translateX(0); }

.wt-card-title { margin: 0 0 0.3rem; font-weight: 600; }
.wt-card-claims { margin: 0; }
/* The margin-top is the ledger's rule applied to something that was already here
   rather than to something new, and it was found by measuring page 3's floor. A claim
   row is a sibling of the row above it, so Starlight's content gap landed between
   every pair of them: the four-claim card was carrying seventy-two pixels of gap it
   never asked for, which is two thirds of the card. Both pages get a tighter card out
   of this and neither gets a shorter stage, because on both of them the floor is set
   by a beat with panels on it rather than by the card. */
.wt-card-claim { display: flex; justify-content: space-between; gap: 0.5rem; margin-top: 0; }
.wt-card-claim dt { margin: 0; color: var(--sl-color-gray-2); }
.wt-card-claim dd { margin: 0; font-weight: 600; }

/* There is no rule for a held-back claim, because the compact card does not render
   one. The struck-through row was tried and removed: it spent four lines of a small
   card on an argument the landing overlay's "never saw" list makes better, and it
   spent them on every beat from the fourth onwards. */

/* Permanent, on every beat, in every state. The reader has to be able to see
   that dropping three claims did not disturb it. */
.wt-card-signature {
	margin: 0.35rem 0 0;
	border-top: 1px dashed var(--sl-color-gray-4);
	padding-top: 0.3rem;
	color: var(--sl-color-gray-3);
	font-size: 0.68rem;
}
.wt-card-signature span {
	color: var(--sl-color-accent-high);
	font-family: var(--__sl-font-mono, monospace);
	word-break: break-all;
}

.wt-panel {
	width: var(--stage-w);
	/* The ledger's rule again. Page 2 never puts two panels on one side, so nothing
	   noticed; page 3's delivery beat puts the checklist and the signature note on the
	   office's side together and they arrived a content gap further apart than the
	   column's own gap says, which is a stage twenty-four pixels taller than it needs
	   to be on the beat that sets the floor for every other beat. */
	margin-top: 0;
	border: 1px solid var(--sl-color-gray-4);
	border-radius: 0.5rem;
	padding: 0.5rem 0.65rem;
	background: var(--sl-color-bg-nav);
	font-size: var(--sl-text-xs);
	/* Tighter than the page's own leading, which is tuned for long-form prose at a
	   full rem. A panel is twelve pixel type in a fifteen-rem column, so most of its
	   list items wrap, and at 1.75 the wrapped lines read as separate items. This is
	   also what pays for the stage's min-height: the till's checklist is the tallest
	   thing in the script and it sets the floor every other beat has to sit at. */
	line-height: 1.5;
}
.wt-panel[data-tone='ask'] { border-color: var(--sl-color-accent); border-width: 2px; }
.wt-panel-heading {
	margin: 0 0 0.25rem;
	color: var(--sl-color-gray-3);
	font-size: 0.68rem;
	letter-spacing: 0.05em;
	text-transform: uppercase;
}
.wt-panel p { margin: 0 0 0.3rem; }
.wt-panel-question { font-weight: 600; }
.wt-panel ul { margin: 0; padding-left: 1.1rem; }
.wt-panel-note { margin: 0.4rem 0 0; color: var(--sl-color-gray-3); font-style: italic; }

/* The box the reader types the texted code into, inside the ask-toned panel the
   consent prompt and the over-share warning already use. Three elements, and every one
   of them declares its own margin-top for the ledger's reason: they are siblings inside
   sl-markdown-content, so silence here is twenty-four pixels apiece.

   Monospace and wide letter spacing on the field, for the same reason the value it is
   being copied from is monospace: the reader is comparing six characters against six
   characters, and proportional digits make that guesswork. Not centred type, though:
   the caret in an empty centred field sits in the middle of nowhere. */
.wt-entry-label {
	display: block;
	margin-top: 0.1rem;
	color: var(--sl-color-text);
	font-weight: 600;
}
.wt-entry-field {
	display: block;
	width: 100%;
	margin-top: 0.35rem;
	border: 1px solid var(--sl-color-gray-4);
	border-radius: 0.4rem;
	background: var(--sl-color-bg);
	padding: 0.3rem 0.45rem;
	color: var(--sl-color-text);
	font: inherit;
	font-family: var(--__sl-font-mono, monospace);
	font-size: var(--sl-text-sm);
	letter-spacing: 0.22em;
}
.wt-entry-field:focus-visible { outline: 2px solid var(--sl-color-accent-high); outline-offset: 1px; }

/* The sentence beside the field, which is the whole reason the disabled advance is
   allowed to be disabled. It says what to do, then says something else when what has
   been typed cannot be the code, then says so when it is. Three states, one element,
   one polite announcement each time it changes.

   It is a definite two lines tall. The three sentences are different lengths, and a
   hint that grew from one line to two would move the panel's bottom edge, which on this
   page is the beat that decides how tall the stage is on every other beat.

   Two class names in the selector, not one, and that is not a flourish: the hint is a
   p inside the panel, so .wt-panel p above is one class and one element and would win
   against a bare .wt-entry-hint. Declaring the margin and then losing it on specificity
   is the same bug as not declaring it, one step further along. */
.wt-panel .wt-entry-hint {
	margin: 0.35rem 0 0;
	min-height: 2.4em;
	color: var(--sl-color-gray-2);
	font-size: 0.68rem;
	line-height: 1.2;
}
.wt-entry-hint[data-state='wrong'] { color: var(--sl-color-accent-high); }

/* A value the reader is invited to compare with another value, so monospace is the
   requirement rather than the decoration: page 2 shows the same sixteen characters
   in the store's question and in the till's checklist, and proportional digits make
   that comparison guesswork. The same family the signature line uses, for the same
   reason.

   It gets a line of its own, which is the fix for the first thing that went wrong
   here. Set inline it wrapped in the middle of the number, so the store's question
   ended in a "1" and the next line started "234567890abcdef", which is worse than
   not showing the number at all: the reader is being invited to compare two values
   and one of them has been cut in half. On its own line the whole value fits in the
   two-column layout, and overflow-wrap only breaks it if a line genuinely cannot
   hold it.

   In the narrow layout it does: the blocks there are 42cqw of a single column, and
   sixteen monospace characters do not fit in that at any size a reader should be
   asked to read. It wraps once, in both of the places it appears, and both halves
   are still on screen and still comparable. Fitting it would mean widening
   --stage-w at narrow widths, and that token also sets the card's travel distance,
   so it is a change with three reader-facing bugs behind it. Rule 1. */
.wt-value {
	display: block;
	margin: 0.1rem 0 0;
	color: var(--sl-color-accent-high);
	font-family: var(--__sl-font-mono, monospace);
	overflow-wrap: break-word;
}

/* A quoted line, anchored to whoever said it. The margin is zeroed for the same
   reason every other block on the stage zeroes it: the column's own gap is the only
   thing that should decide how far apart two blocks on one side sit. */
.wt-quote {
	width: var(--stage-w);
	margin-top: 0;
	border: 1px solid var(--sl-color-gray-4);
	border-radius: 0.7rem;
	padding: 0.5rem 0.7rem;
	background: var(--sl-color-bg-nav);
	font-size: var(--sl-text-xs);
}
.wt-quote p { margin: 0; }

/* The square code on an actor's screen. It takes the width token like every other
   block, which is rule 1 and is also the thing the reader asked for by name: a square
   sized to itself does not share its edges with the post underneath it.

   The margins are declared rather than left alone, twice over. A figure carries a user
   agent margin on all four sides, and anything on this stage with a preceding sibling
   also picks up Starlight's content gap, so silence here would be a square nudged in
   from both directions inside its own panel.

   The drawing is centred by a margin on the drawing, not by text-align on this figure.
   Starlight's reset makes an svg display:block, so the property has nothing to centre,
   and this is the second asset on the site to need the workaround. */
.wt-code {
	width: var(--stage-w);
	margin: 0;
	border: 1px solid var(--sl-color-gray-4);
	border-radius: 0.5rem;
	padding: 0.5rem;
	background: var(--sl-color-bg-nav);
}
.wt-code svg { display: block; width: 100%; height: auto; margin: 0 auto; }
.wt-code-caption {
	margin: 0.4rem 0 0;
	color: var(--sl-color-gray-3);
	font-size: 0.68rem;
	line-height: 1.4;
	text-align: center;
}

/* Every advance is one of these, and it always says what the actor does. */
.wt-action {
	display: inline-block;
	margin-top: 0.4rem;
	border: 1px solid var(--sl-color-accent);
	border-radius: 0.5rem;
	background: var(--sl-color-accent);
	padding: 0.4rem 0.8rem;
	color: var(--sl-color-black);
	font: inherit;
	font-size: var(--sl-text-xs);
	font-weight: 600;
	text-align: left;
	cursor: pointer;
	animation: wt-breathe 2.4s ease-in-out infinite;
}
.wt-action:hover { filter: brightness(1.08); }
.wt-action:focus-visible { outline: 2px solid var(--sl-color-accent-high); outline-offset: 2px; }

/* The one beat where the advance is not yet usable: the reader has a code to type
   first. Quieter and not breathing, because the attract animation is for the control
   the reader is being pointed at and on that beat that is the field. It keeps its box
   and its place, so nothing moves when it comes back to life, and it is never the only
   thing saying why it is asleep: the hint beside the field is. */
.wt-action:disabled {
	opacity: 0.5;
	animation: none;
	cursor: default;
}
.wt-action:disabled:hover { filter: none; }

@keyframes wt-breathe {
	0%, 100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--sl-color-accent) 55%, transparent); }
	50% { box-shadow: 0 0 0 7px transparent; }
}

/* The overlay covers the whole stage by spanning every track of the grid rather
   than by leaving flow, and bleeds out over the stage's padding with a negative
   margin. Two things that buys, both of which the absolute version got wrong when
   it was tried: the stage grows to fit the overlay, so the decoy line and the
   action are never below a fold inside a scrolling box, and there is still exactly
   nothing on this stage positioned at an offset somebody has to maintain. */
.wt-overlay {
	grid-row: 1 / -1;
	grid-column: 1 / -1;
	z-index: 3;
	display: flex;
	align-items: center;
	justify-content: center;
	margin: calc(-1 * var(--stage-pad));
	padding: var(--stage-pad);
	/* The one colour on this stage that is not a Starlight custom property, and
	   deliberately: a scrim is not a theme colour, it is the absence of the page.
	   Starlight flips --sl-color-black to white in light mode, so every token it
	   offers would make this a pale wash in one of the two themes, and "dark
	   enough that there is nothing else to look at" is the requirement. Term.astro
	   bakes a black shadow for the same reason. */
	background: rgb(0 0 0 / 0.74);
}
.wt-overlay-panel {
	max-width: 30rem;
	border: 1px solid var(--sl-color-gray-4);
	border-radius: 0.7rem;
	background: var(--sl-color-bg);
	padding: 0.9rem 1.2rem;
	color: var(--sl-color-text);
	font-size: var(--sl-text-sm);
}
.wt-overlay-panel:focus-visible { outline: 2px solid var(--sl-color-accent-high); outline-offset: 2px; }
.wt-overlay-title { margin: 0 0 0.5rem; font-size: var(--sl-text-lg); font-weight: 600; }
.wt-overlay-heading { margin: 0.6rem 0 0.2rem; font-weight: 600; }
.wt-overlay-list { margin: 0; padding-left: 1.2rem; }
.wt-overlay-never li { opacity: 0.65; text-decoration: line-through; }
.wt-overlay-note { margin: 0.7rem 0 0; font-style: italic; }

/* One or two offers, laid out as a row that wraps. The replay is offered from in
   here rather than from under the page, because this is where the reader is looking
   when they have just found out what the store learned. Two inline-blocks with
   nothing between them touch, so the gap is the rule that has to exist. */
.wt-overlay-actions { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.6rem; }

.wt-footer {
	display: flex;
	flex-direction: column;
	gap: 0.6rem;
	border-top: 1px solid var(--sl-color-gray-5);
	padding: 0.7rem 1rem;
	background: var(--sl-color-bg-nav);
	font-size: var(--sl-text-xs);
}
.wt-footer-row { display: flex; flex-wrap: wrap; align-items: center; gap: 0.9rem; }

/* The undo button and the counter used to be declared here and moved to
   stepControlStyles.ts at ticket 12, when page 8's transcript walk became the
   second step machine on the site to put the same two controls under a reader.
   Moved verbatim, and prepended above, so nothing about either changed. */

/* The drawers under the stage, stacked. Stacked rather than side by side because an
   open drawer's body is bytes or sentences and wants the whole width; two narrow
   columns of base64 is worse than one.

   The margin declarations in this block are not tidying and the ledger has the story:
   Starlight puts a top margin on any element with a preceding sibling inside
   sl-markdown-content, and this island renders inside that. So the second drawer would
   arrive a content gap below the first one, on top of the gap declared here, and every
   new element inside the second drawer would inherit the same surprise. Declared
   explicitly, so this file decides. */
.wt-drawers { display: grid; gap: 0.45rem; margin-top: 0; }

.wt-wire summary { cursor: pointer; }
.wt-wire-body { padding-top: 0.4rem; }
.wt-wire-label { margin: 0; font-weight: 600; }
.wt-wire-summary { margin: 0.15rem 0 0; color: var(--sl-color-gray-2); }
.wt-wire-raw {
	max-height: 10rem;
	margin: 0.4rem 0 0;
	overflow: auto;
	font-size: 0.65rem;
	white-space: pre-wrap;
	word-break: break-all;
}

/* The second drawer: what the actor did that the beat did not narrate. Page 3 only,
   because page 2's script declares no such list on any beat.

   It grows down the script, and it is allowed to. A drawer a reader has opened is a
   drawer whose contents they are reading, and an accumulating list that stayed the
   same height would either be clipped or be mostly reserved emptiness on the beats
   that have least to say. The stage's own no-jumping guarantee is above this, inside
   the frame; both drawers are below it, collapsed by default, and both of them change
   size as the beats change. The one that already shipped does exactly the same thing:
   the wire drawer goes from one line saying nothing is in flight to a capped block of
   bytes. */
.wt-unseen { margin-top: 0; }
.wt-unseen summary { cursor: pointer; }
.wt-unseen-body { margin-top: 0; padding-top: 0.4rem; }
.wt-unseen-list { margin: 0; padding-left: 1.1rem; color: var(--sl-color-gray-2); }
.wt-unseen-empty { margin: 0; color: var(--sl-color-gray-3); }

/* Narrow columns stop being two columns. A media query rather than a container
   query on purpose: the stage is the container, and a container query cannot
   style the container it queries, only its descendants. The card's lane still
   spans the grid, so it travels the full width of whatever the stage is, and the
   42cqw term inside --stage-w keeps it from outgrowing a single column.

   Every child is re-placed here, not just the columns, and rule 5 above is why:
   one leftover column declaration is three reader-facing bugs at 380px. The lane
   and the floor keep their 1 / -1 span from above, which is now the whole of the
   single column. */
@media (max-width: 34rem) {
	/* Rule 6's scope. The equal-height guarantee belongs to the two-column layout:
	   a stage tall enough to fit the checklist beat side by side is most of a phone
	   screen of nothing on the beats that have one prop, so here the stage sizes to
	   its content. The floor's reserved slot stays, because that one costs a button's
	   height and is what stops the columns above it moving. */
	.wt-stage { grid-template-columns: 1fr; grid-template-rows: auto auto auto auto; min-height: 0; }
	.wt-lane { grid-row: 1; }
	/* Top to bottom in the order the two columns read left to right, which is the
	   order the locator strip above the stage lights them in. */
	.wt-col[data-side='left'] { grid-row: 2; grid-column: 1; }
	.wt-col[data-side='right'] { grid-row: 3; grid-column: 1; align-items: flex-start; }
	/* The floor keeps its reserved height and stops being three columns. There is no
	   gutter to put a second control in at this width, so a fork stacks its two
	   choices instead, primary first. Flex rather than one grid column on purpose:
	   under flex the children's grid-column declarations stop meaning anything, which
	   is the only way to be sure neither of them asks for a track that is not there.
	   Rule 5 is what that sentence is about. The height relaxes to a minimum here
	   because two stacked choices are genuinely taller than one button, and the
	   equal-height guarantee this would break belongs to the two-column layout. */
	.wt-floor {
		grid-row: 4;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.4rem;
		height: auto;
		min-height: var(--stage-slot-h);
	}
	.wt-floor .wt-choice { margin-left: 0; }
}

/* Every animation on the stage, off. The attract animation on the action button
   is the one this is an acceptance criterion for, but a card sliding across a
   counter is exactly the same request. */
@media (prefers-reduced-motion: reduce) {
	.wt-action { animation: none; }
	.wt-card { transition: none; }
	.wt-tail { transition: none; }
	.wt-post-figure { transition: none; }
}
`;function x({unseen:e}){return(0,u.jsxs)(`details`,{className:`wt-unseen`,children:[(0,u.jsx)(`summary`,{children:`What the wallet did that you did not see`}),(0,u.jsx)(`div`,{className:`wt-unseen-body`,children:e.length>0?(0,u.jsx)(`ul`,{className:`wt-unseen-list`,children:e.map(e=>(0,u.jsx)(`li`,{children:e},e))}):(0,u.jsx)(`p`,{className:`wt-unseen-empty`,children:`Nothing yet. The wallet has not been opened.`})})]})}function S(e){let{base:n,lead:r,tails:i,isDecision:a}=e,[o,s]=(0,l.useState)(`base`),[c,u]=(0,l.useState)(null),d=(0,l.useMemo)(()=>{if(o===`base`)return n;let e=c===null?void 0:i[c];return e===void 0?r:[...r,...e]},[o,c,n,r,i]),f=t(d);return{...f,mode:o,steps:d,awaitingChoice:a(f.step),choose:e=>{u(e),f.next()},replay:()=>{s(`replay`),u(null),f.reset()},restart:()=>{s(`base`),u(null),f.reset()}}}function C({traffic:e}){return(0,u.jsxs)(`details`,{className:`wt-wire`,children:[(0,u.jsx)(`summary`,{children:`Peek at the wire`}),e?(0,u.jsxs)(`div`,{className:`wt-wire-body`,children:[(0,u.jsx)(`p`,{className:`wt-wire-label`,children:e.label}),(0,u.jsx)(`p`,{className:`wt-wire-summary`,children:e.summary}),(0,u.jsx)(`pre`,{className:`wt-wire-raw`,children:e.raw})]}):(0,u.jsx)(`div`,{className:`wt-wire-body`,children:(0,u.jsx)(`p`,{className:`wt-wire-summary`,children:`Nothing is in flight at this step.`})})]})}function w(e){return(0,u.jsxs)(u.Fragment,{children:[e.text,e.chip!==void 0&&(0,u.jsx)(`code`,{className:`wt-value`,children:e.chip})]})}function T({script:e,replay:t,stage:n,ariaLabel:i,minHeight:a}){let o=(0,l.useMemo)(()=>({}),[]),s=S({base:e,lead:t?.lead??e,tails:t?.tails??o,isDecision:e=>e.decision!==void 0}),c=s.step,p=(0,l.useRef)(!1),h=(0,l.useRef)(null),_=(0,l.useRef)(null),[v,T]=(0,l.useState)(``);(0,l.useEffect)(()=>{T(``)},[c.id]);let E=c.codeEntry===void 0||v===c.codeEntry.expects;(0,l.useEffect)(()=>{if(p.current&&!c.landing){if(c.codeEntry){_.current?.focus();return}h.current?.focus()}},[c.id,c.landing,c.codeEntry]);function D(){p.current=!0,s.next()}function O(){p.current=!0,s.back()}function k(e){p.current=!0,e===`restart`&&s.restart(),e===`replay`&&s.replay()}let A=e=>n.left.key===e?`left`:`right`,j=A(c.actor),M=A(n.travelsFrom??n.left.key)===`left`?`rightward`:`leftward`,N={"--stage-min-h":a},P=c.landing||c.decision?void 0:c.consent?.confirmLabel??c.action?.label;function F(e){let t=e===`left`?n.left:n.right,r=t=>A(t)===e;return(0,u.jsxs)(u.Fragment,{children:[c.quote&&r(c.quote.from)&&(0,u.jsx)(`div`,{className:`wt-quote`,children:(0,u.jsx)(`p`,{children:w(c.quote)})}),c.offerCode&&r(c.actor)&&(0,u.jsx)(y,{code:c.offerCode}),c.codeEntry&&r(c.actor)&&(0,u.jsx)(f,{spec:c.codeEntry,typed:v,onType:T,field:_}),c.consent&&r(c.actor)&&(0,u.jsxs)(d,{heading:c.consent.heading,tone:`ask`,children:[(0,u.jsx)(`p`,{className:`wt-panel-question`,children:c.consent.question}),(0,u.jsx)(`p`,{children:c.consent.detail})]}),c.decision&&r(c.actor)&&(0,u.jsxs)(d,{heading:c.decision.heading,tone:`ask`,children:[(0,u.jsx)(`p`,{className:`wt-panel-question`,children:c.decision.question}),(0,u.jsx)(`p`,{children:c.decision.detail})]}),c.checklist&&r(c.actor)&&(0,u.jsxs)(d,{heading:c.checklist.heading,tone:`plain`,children:[(0,u.jsx)(`ul`,{children:c.checklist.items.map(e=>(0,u.jsx)(`li`,{children:w(e)},e.text))}),c.checklist.note&&(0,u.jsx)(`p`,{className:`wt-panel-note`,children:c.checklist.note})]}),c.signatureNote&&r(c.actor)&&(0,u.jsx)(d,{heading:c.signatureNote.heading,tone:`plain`,children:(0,u.jsx)(`p`,{children:c.signatureNote.text})}),(0,u.jsxs)(`div`,{className:`wt-post`,"data-acting":c.actor===t.key?`true`:`false`,children:[(0,u.jsx)(`div`,{className:`wt-post-figure`,"aria-hidden":`true`,children:t.figure}),(0,u.jsx)(`div`,{className:`wt-post-label`,children:t.label})]})]})}let I=j===`left`?n.left:n.right;return(0,u.jsxs)(`div`,{className:`wt-root`,role:`group`,"aria-label":i,children:[(0,u.jsx)(`style`,{children:b}),(0,u.jsxs)(`div`,{className:`wt-frame`,children:[(0,u.jsxs)(`div`,{className:`wt-band`,"data-acting":j,"aria-live":`polite`,"aria-atomic":`true`,children:[(0,u.jsxs)(`span`,{className:`wt-chip`,children:[(0,u.jsx)(`span`,{"aria-hidden":`true`,children:I.figure}),I.label]}),(0,u.jsx)(`p`,{className:`wt-band-title`,children:c.title}),(0,u.jsx)(`p`,{className:`wt-band-text`,children:c.narration}),(0,u.jsx)(`span`,{className:`wt-tail`,"aria-hidden":`true`})]}),(0,u.jsxs)(`div`,{className:`wt-stage`,style:N,children:[(0,u.jsx)(`div`,{className:`wt-lane`,children:(0,u.jsx)(m,{kept:c.kept,crossed:c.crossed===!0,travel:M})}),(0,u.jsx)(`div`,{className:`wt-col`,"data-side":`left`,children:F(`left`)}),(0,u.jsx)(`div`,{className:`wt-col`,"data-side":`right`,children:F(`right`)}),(0,u.jsxs)(`div`,{className:`wt-floor`,children:[P!==void 0&&(0,u.jsx)(`button`,{type:`button`,className:`wt-action`,ref:h,onClick:D,disabled:!E,children:P}),c.decision?.choices.map((e,t)=>(0,u.jsx)(`button`,{type:`button`,className:e.tone===`primary`?`wt-action`:`wt-choice`,"data-tone":e.tone,ref:t===0?h:void 0,onClick:()=>{p.current=!0,s.choose(e.branch)},children:e.label},e.branch))]}),c.landing&&(0,u.jsx)(g,{panel:c.landing,title:c.title,onAction:k,onDismiss:O})]}),(0,u.jsxs)(`div`,{className:`wt-footer`,children:[(0,u.jsxs)(`div`,{className:`wt-drawers`,children:[(0,u.jsx)(C,{traffic:c.wire}),c.hidden!==void 0&&(0,u.jsx)(x,{unseen:c.hidden})]}),(0,u.jsxs)(`div`,{className:`wt-footer-row`,children:[(0,u.jsx)(`button`,{type:`button`,className:`wt-undo`,onClick:O,disabled:s.atStart,children:`Undo that step`}),(0,u.jsx)(r,{grade:`scripted`}),(0,u.jsx)(`p`,{className:`wt-count`,children:s.awaitingChoice?`Step ${s.index+1}, and what comes next is your choice`:`Step ${s.index+1} of ${s.count}`})]})]})]})]})}export{T as Walkthrough,T as default};