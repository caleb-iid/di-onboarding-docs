import{t as e}from"./react.CyOsqXVf.js";import{n as t,r as n}from"./badgeStyles.Cpre6BPF.js";import{t as r}from"./playgroundStyles.ByDC1zkd.js";var i=e(),a=`
.st-note {
	margin-top: 0.5rem;
	font-size: var(--sl-text-sm);
	color: var(--sl-color-gray-2);
}

/* The published list, drawn as one square per credential. Eight to a row so the
   grid stays readable at a phone width, and a fixed column count rather than an
   auto fit, because the index of a square is counted by eye and a row that
   reflowed would make the count wrong. */
.st-grid {
	margin-top: 0.75rem;
	padding-left: 0;
	list-style: none;
	display: grid;
	grid-template-columns: repeat(8, 1fr);
	gap: 0.3rem;
	max-width: 22rem;
}

.st-grid li {
	margin-top: 0;
}

/* One entry. A real button, because clicking it changes the published list, and
   a square that a keyboard cannot reach would put 64 of the page's controls out
   of reach at once. */
.st-cell {
	margin-top: 0;
	display: block;
	width: 100%;
	aspect-ratio: 1;
	padding: 0;
	border: 1px solid var(--sl-color-gray-4);
	border-radius: 0.2rem;
	background: var(--sl-color-gray-6);
	cursor: pointer;
}

.st-cell[data-status='1'] {
	background: var(--sl-color-red);
	border-color: var(--sl-color-red);
}

.st-cell[data-status='2'] {
	background: var(--sl-color-orange);
	border-color: var(--sl-color-orange);
}

/* The reader's own credential. Marked by a ring rather than by a colour of its
   own, because its colour has to stay free to say what its status is. */
.st-cell[data-mine='true'] {
	outline: 2px solid var(--sl-color-text-accent);
	outline-offset: 2px;
}

.st-cell:focus-visible {
	outline: 2px solid var(--sl-color-white);
	outline-offset: 2px;
}

.st-legend {
	margin-top: 0.75rem;
	padding-left: 0;
	list-style: none;
	display: flex;
	flex-wrap: wrap;
	gap: 0.9rem;
	font-size: var(--sl-text-sm);
}

.st-legend li {
	margin-top: 0;
	display: flex;
	align-items: center;
	gap: 0.4rem;
}

.st-swatch {
	margin-top: 0;
	display: inline-block;
	width: 0.8rem;
	height: 0.8rem;
	border: 1px solid var(--sl-color-gray-4);
	border-radius: 0.2rem;
	background: var(--sl-color-gray-6);
}

.st-swatch[data-status='1'] {
	background: var(--sl-color-red);
	border-color: var(--sl-color-red);
}

.st-swatch[data-status='2'] {
	background: var(--sl-color-orange);
	border-color: var(--sl-color-orange);
}

.st-controls {
	margin-top: 0.75rem;
	display: flex;
	flex-wrap: wrap;
	gap: 0.5rem;
}

.st-set {
	margin-top: 0;
	font: inherit;
	font-size: var(--sl-text-sm);
	color: var(--sl-color-white);
	background: transparent;
	border: 1px solid var(--sl-color-gray-4);
	border-radius: 0.3rem;
	padding: 0.3rem 0.7rem;
	cursor: pointer;
}

.st-set:hover {
	border-color: var(--sl-color-text-accent);
}

.st-faults {
	margin-top: 0.6rem;
	padding-left: 0;
	list-style: none;
}

.st-faults li {
	margin-top: 0;
}

.st-fault {
	margin-top: 0.35rem;
	display: flex;
	align-items: center;
	gap: 0.5rem;
	font-size: var(--sl-text-sm);
	cursor: pointer;
}

.st-fault input {
	margin-top: 0;
	width: 1rem;
	height: 1rem;
	cursor: pointer;
}

/* The procedure. Numbered, because the order is the teaching: a checker that read
   the bit before checking whose list it is has run every rule and still been
   lied to. */
.st-steps {
	margin-top: 0.75rem;
	padding-left: 0;
	list-style: none;
	counter-reset: st-step;
}

.st-step {
	margin-top: 0.5rem;
	border-left: 3px solid var(--sl-color-green);
	padding-left: 0.6rem;
}

.st-step[data-result='fail'] {
	border-left-color: var(--sl-color-red);
}

.st-step[data-result='skipped'] {
	border-left-color: var(--sl-color-gray-4);
}

.st-step-rule {
	margin-top: 0;
	font-weight: 600;
}

.st-step-rule::before {
	counter-increment: st-step;
	content: counter(st-step) ". ";
	color: var(--sl-color-gray-3);
}

.st-step-note {
	margin-top: 0.2rem;
	font-size: var(--sl-text-sm);
	color: var(--sl-color-gray-2);
}

.st-step-mark {
	margin-top: 0;
	font-size: var(--sl-text-xs);
	text-transform: uppercase;
	letter-spacing: 0.04em;
	color: var(--sl-color-gray-3);
}

/* The answer. A definite height, because it is the one thing on this island whose
   wording changes as the reader clicks, and the three outcomes are not the same
   length: without a floor, the badge row under it would rise and fall while a
   reader worked down the grid. Measured as three lines of the outcome plus its
   note, which is the longest of the three. */
.st-verdict {
	margin-top: 0.9rem;
	min-height: 4.4em;
	font-weight: 600;
	border-left: 3px solid var(--sl-color-green);
	padding-left: 0.6rem;
}

.st-verdict[data-outcome='refused'] {
	border-left-color: var(--sl-color-red);
}

.st-verdict[data-outcome='unusable'] {
	border-left-color: var(--sl-color-orange);
}

.st-verdict-note {
	margin-top: 0.2rem;
	display: block;
	font-weight: 400;
	font-size: var(--sl-text-sm);
	color: var(--sl-color-gray-2);
}
`;function o(e,t){return e.length*8/t}function s(e,t,n){if(!Number.isInteger(n)||n<0)return{ok:!1,problem:`An index has to be a whole number and zero or more, not ${n}.`};let r=o(e,t);if(n>=r)return{ok:!1,problem:`Index ${n} is past the end of a list that holds ${r}, so there is no status to read.`};let i=8/t,a=e[Math.floor(n/i)]??0,s=n%i*t,c=(1<<t)-1;return{ok:!0,value:a>>s&c}}function c(e,t,n,r){let i=s(e,t,n);if(!i.ok)throw Error(i.problem);let a=(1<<t)-1;if(!Number.isInteger(r)||r<0||r>a)throw Error(`${t} bits hold 0 to ${a}, so ${r} does not fit in one status.`);let o=8/t,c=Math.floor(n/o),l=n%o*t,u=[...e];return u[c]=((u[c]??0)&~(a<<l)|r<<l)&255,u}function l(e){return e===0?{label:`Valid`,accepted:!0,note:`The credential has not been withdrawn.`}:e===1?{label:`Invalid`,accepted:!1,note:`The credential has been revoked. This is permanent.`}:e===2?{label:`Suspended`,accepted:!1,note:`The credential is withdrawn for now and may come back.`}:{label:`Application specific, ${`0x${e.toString(16).padStart(2,`0`).toUpperCase()}`}`,accepted:!1,note:`Section 7 leaves this value to whoever runs the list, so a general checker cannot read it and does not accept on it.`}}var u=`statuslist+jwt`;function d(e,t,n){let r=[],i=(e,t,n)=>(r.push({rule:e,section:t,result:`fail`,note:n}),{steps:r,reading:null,meaning:null,outcome:`unusable`,note:`The list did not survive validation, so nothing was read out of it. Section 8.3 says to reject, and rejecting is not the same as deciding the credential is fine.`}),a=(e,t,n)=>{r.push({rule:e,section:t,result:`pass`,note:n})};if(typeof e.uri!=`string`||e.uri===``)return i(`The credential names a list`,`6`,`There is no address to fetch.`);if(a(`The credential names a list`,`6`,`Fetch ${e.uri} and expect a Status List Token.`),t.type!==`statuslist+jwt`)return i(`What came back is a Status List Token`,`5.1`,`Its type is ${t.type}, and only ${u} is a status list.`);if(a(`What came back is a Status List Token`,`5.1`,`Its type header says ${u}.`),r.push({rule:`The token signature is valid, and the key belongs to the status issuer`,section:`8.3`,result:`skipped`,note:`Not done on this page, because nothing here has a key. A real checker does this, it is not optional, and how it finds the key is the gap this page is about.`}),t.subject!==e.uri)return i(`The token subject is the address the credential named`,`8.3`,`The credential pointed at ${e.uri} and the token says it is ${t.subject}. This is the substitution defence: without it, anybody who can steer the fetch can hand back a list of their own.`);if(a(`The token subject is the address the credential named`,`8.3`,`The token says it is the list the credential pointed at, so it is not a different list handed back in its place.`),!Number.isFinite(t.issuedAt)||t.issuedAt>n)return i(`The token was issued in the past`,`8.3`,`A list dated in the future has not been published yet, whatever it says about anybody.`);if(a(`The token was issued in the past`,`8.3`,`Issued ${Math.round((n-t.issuedAt)/60)} minutes ago. How old is too old is local policy, and the document says so.`),t.expiresAt!==void 0&&t.expiresAt<=n)return i(`The token has not expired`,`8.3`,`This list expired. An expired list is not a weaker answer, it is no answer.`);a(`The token has not expired`,`8.3`,t.expiresAt===void 0?`This token carries no expiry, which the draft recommends rather than requires.`:`Good for another ${Math.round((t.expiresAt-n)/60)} minutes.`);let o=s(t.bytes,t.bits,e.index);if(!o.ok)return r.push({rule:`Read the status at index ${e.index}`,section:`4.1`,result:`fail`,note:o.problem}),{steps:r,reading:o,meaning:null,outcome:`unusable`,note:`Section 8.3 says an index outside the list is a rejection. Reading a nought there would be the dangerous answer, because nought is the value that means valid.`};let c=l(o.value);return r.push({rule:`Read the status at index ${e.index}`,section:`4.1`,result:`pass`,note:`The ${t.bits} bits at that index hold ${o.value}, which section 7 calls ${c.label}.`}),{steps:r,reading:o,meaning:c,outcome:c.accepted?`accepted`:`refused`,note:c.note}}var f=`https://issuer.example.gov.za/statuslists/1`,p=`https://issuer.example.gov.za`,m=[0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0],h=`eNpzYGBg4GAAAUYGBgcGBgAFNgCK`,g=43200,_=n(),v=4096,y=`https://issuer.example.gov.za/statuslists/9`,b=[{label:`Revoke this credential`,value:1},{label:`Suspend this credential`,value:2},{label:`Put it back`,value:0}],x=[0,1,2];function S(e){let t=Array(e.length*2/8).fill(0);return e.reduce((e,t,n)=>c(e,2,n,t),t)}function C(e){return[`{`,`  "status": {`,`    "status_list": {`,`      "idx": ${e},`,`      "uri": "${f}"`,`    }`,`  }`,`}`].join(`
`)}function w(e){return[`{`,`  "typ": "${e.type}",`,`  "alg": "ES256",`,`  "kid": "${p}/keys/status-1"`,`}`,`.`,`{`,`  "sub": "${e.subject}",`,`  "iat": ${e.issuedAt},`,`  "exp": ${e.expiresAt},`,`  "ttl": ${e.timeToLive},`,`  "status_list": {`,`    "bits": ${e.bits},`,`    "lst": "${h}"`,`  }`,`}`].join(`
`)}function T(){let[e,n]=(0,i.useState)(m),[s,c]=(0,i.useState)(!1),[p,h]=(0,i.useState)(!1),[T]=(0,i.useState)(()=>Math.floor(Date.now()/1e3)),E=(e,t)=>{n(n=>{let r=[...n];return r[e]=t,r})},D=e=>{n(t=>{let n=[...t];return n[e]=((t[e]??0)+1)%3,n})},O={type:u,subject:s?y:f,issuedAt:T-2400,expiresAt:T+g,timeToLive:g,bits:2,bytes:S(e)},k=p?v:27,A=d({uri:f,index:k},O,T),j=A.outcome===`accepted`?`The checker accepts the credential.`:A.outcome===`refused`?`The checker refuses the credential.`:`The checker cannot say, so it refuses to guess.`;return(0,_.jsxs)(`div`,{className:`pg-root st-root`,children:[(0,_.jsx)(`style`,{children:`${r}${a}`}),(0,_.jsx)(`p`,{className:`pg-lede`,children:`A status list is one file, shared by everybody an issuer has ever issued to. Below is a small one, drawn one square per credential, and the credential this site has been following is the ringed square. Change any square and the checker under it runs again. Nothing here is signed and no key is involved: what runs is the reading rules, the same ones a real checker runs.`}),(0,_.jsxs)(`section`,{className:`pg-panel`,children:[(0,_.jsx)(`h3`,{children:`What the credential says`}),(0,_.jsx)(`p`,{children:`Two things, and no more than two: an address to fetch, and a place in what comes back. The credential carries no status of its own, which is why an issuer can change its mind after handing it over.`}),(0,_.jsx)(`pre`,{className:`pg-bytes st-reference`,children:C(k)})]}),(0,_.jsxs)(`section`,{className:`pg-panel`,children:[(0,_.jsx)(`h3`,{children:`The list that address returns`}),(0,_.jsx)(`pre`,{className:`pg-bytes st-token`,children:w(O)}),(0,_.jsx)(`p`,{className:`st-note`,children:`That encoded string is the list as the issuer published it, compressed and then written in an alphabet that survives a web address. This page does not recompress: flip a square below and a real issuer would republish, but the string above stays as published, because a compressor shipped to keep a demo in step would be a dependency bought with nothing.`}),(0,_.jsx)(`ul`,{className:`st-grid`,children:e.map((e,t)=>(0,_.jsx)(`li`,{children:(0,_.jsx)(`button`,{type:`button`,className:`st-cell`,"data-index":t,"data-status":e,"data-mine":t===27,"aria-label":`Entry ${t}, ${l(e).label}${t===27?`, this credential`:``}`,onClick:()=>D(t)})},t))}),(0,_.jsx)(`ul`,{className:`st-legend`,children:x.map(e=>(0,_.jsxs)(`li`,{children:[(0,_.jsx)(`span`,{className:`st-swatch`,"data-status":e,"aria-hidden":`true`}),l(e).label]},e))}),(0,_.jsxs)(`p`,{className:`st-note`,children:[o(O.bytes,2),` entries at `,2,` bits each, which is `,O.bytes.length,` bytes. A real list holds hundreds of thousands, and the size is the privacy property rather than an implementation detail: a checker downloads the whole thing, so the issuer never learns which entry was being asked about.`]}),(0,_.jsx)(`div`,{className:`st-controls`,children:b.map(e=>(0,_.jsx)(`button`,{type:`button`,className:`st-set`,onClick:()=>E(27,e.value),children:e.label},e.label))})]}),(0,_.jsxs)(`section`,{className:`pg-panel`,children:[(0,_.jsx)(`h3`,{children:`What a checker does with it`}),(0,_.jsx)(`p`,{children:`The procedure below is section 8.3 of the draft, in the order it is written. Break one of these and watch where it stops.`}),(0,_.jsxs)(`ul`,{className:`st-faults`,children:[(0,_.jsx)(`li`,{children:(0,_.jsxs)(`label`,{className:`st-fault`,children:[(0,_.jsx)(`input`,{type:`checkbox`,checked:s,onChange:e=>c(e.target.checked)}),`Answer with a different list`]})}),(0,_.jsx)(`li`,{children:(0,_.jsxs)(`label`,{className:`st-fault`,children:[(0,_.jsx)(`input`,{type:`checkbox`,checked:p,onChange:e=>h(e.target.checked)}),`Ask for an index past the end`]})})]}),(0,_.jsx)(`ol`,{className:`st-steps`,children:A.steps.map(e=>(0,_.jsxs)(`li`,{className:`st-step`,"data-result":e.result,children:[(0,_.jsx)(`p`,{className:`st-step-rule`,children:e.rule}),(0,_.jsx)(`p`,{className:`st-step-mark`,children:e.result===`pass`?`Passed, section ${e.section}`:e.result===`fail`?`Failed, section ${e.section}`:`Not done here, section ${e.section}`}),(0,_.jsx)(`p`,{className:`st-step-note`,children:e.note})]},e.rule))}),(0,_.jsxs)(`p`,{className:`st-verdict`,"data-outcome":A.outcome,role:`status`,"aria-live":`polite`,children:[j,(0,_.jsx)(`span`,{className:`st-verdict-note`,children:A.note})]})]}),(0,_.jsx)(`div`,{className:`pg-badge-row`,children:(0,_.jsx)(t,{grade:`live`})})]})}export{T as StatusListDemo,T as default};