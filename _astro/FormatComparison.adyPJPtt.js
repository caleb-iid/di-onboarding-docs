import{t as e}from"./react.CyOsqXVf.js";import{n as t,r as n,t as r}from"./badgeStyles.Cpre6BPF.js";import{n as i}from"./national-id-credential.BpdMrnoS.js";var a=e(),o=r+`
.fc-root {
	margin-top: 1.5rem;
	border: 1px solid var(--sl-color-gray-5);
	border-radius: 0.5rem;
	padding: 1rem;
	background: var(--sl-color-black);
}

.fc-lede {
	margin-top: 0;
}

/* The controls are a row that wraps rather than a scroller, because six of them
   do not fit across a phone and a control a reader has to scroll sideways to
   find is a control they will not find. */
.fc-parts {
	margin-top: 0.75rem;
	display: flex;
	flex-wrap: wrap;
	gap: 0.4rem;
}

.fc-part {
	margin-top: 0;
	font: inherit;
	font-size: var(--sl-text-sm);
	color: var(--sl-color-text);
	background: var(--sl-color-gray-6);
	border: 1px solid var(--sl-color-gray-5);
	border-radius: 999px;
	padding: 0.25rem 0.8rem;
	cursor: pointer;
}

.fc-part[aria-pressed='true'] {
	color: var(--sl-color-black);
	background: var(--sl-color-text-accent);
	border-color: var(--sl-color-text-accent);
	font-weight: 600;
}

/* A definite height, because the note is the one thing on this island that
   changes as the reader clicks. A block that grew would push both columns down
   the page under the pointer that was aiming at them, which is the same argument
   the code entry hint on page 3 settled.

   The number is measured rather than guessed, the way the stage floor is.
   Temporarily set this to 0, click each part and read scrollHeight: at
   Playwright's desktop viewport the seven states came out 25, 74, 98, 49, 98, 74
   and 74 pixels. Two notes at four lines is most of a screenful of reserved
   emptiness, so those two were shortened to three lines and the box was set just
   above the three line measurement. If a reworded note comes out taller, the test
   that fails is the one about the columns not moving, and the fix is to shorten
   the note rather than to raise this. */
.fc-note {
	margin-top: 0.75rem;
	min-height: 5.5em;
	font-size: var(--sl-text-sm);
	color: var(--sl-color-gray-2);
}

/* Two columns where there is room and one where there is not. The comparison is
   the point, so they sit side by side whenever a reader can hold both in one
   look, and stack rather than shrink when they cannot. */
.fc-panes {
	margin-top: 0.5rem;
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));
	gap: 1rem;
}

.fc-pane {
	margin-top: 0;
	border: 1px solid var(--sl-color-gray-5);
	border-radius: 0.35rem;
	padding: 0.6rem 0.75rem;
	min-width: 0;
}

.fc-pane h3 {
	margin-top: 0;
	font-size: var(--sl-text-lg);
}

.fc-caption {
	margin-top: 0.25rem;
	font-size: var(--sl-text-sm);
}

.fc-label {
	margin-top: 0.6rem;
	font-size: var(--sl-text-sm);
	color: var(--sl-color-gray-2);
}

/* Bytes wrap rather than scroll. The reader is being asked to compare one of
   these against the one beside it, and a string that has to be scrolled sideways
   cannot be compared to anything. */
.fc-bytes {
	margin-top: 0.3rem;
	font-family: var(--sl-font-mono);
	font-size: var(--sl-text-xs);
	line-height: 1.6;
	white-space: pre-wrap;
	overflow-wrap: anywhere;
	background: var(--sl-color-gray-6);
	border: 1px solid var(--sl-color-gray-5);
	border-radius: 0.25rem;
	padding: 0.4rem 0.55rem;
}

/* The highlight. A real mark element, so a reader who has turned styling off
   still gets the browser default rather than nothing at all. */
.fc-mark {
	background: var(--sl-color-accent-low);
	color: var(--sl-color-white);
	border-radius: 2px;
	padding: 0 0.1em;
}

.fc-badge-row {
	margin-top: 1rem;
	display: flex;
	justify-content: flex-end;
	font-size: var(--sl-text-xs);
}
`,s={digestId:19,random:`6F2C81D90B3A475E08C62F19D5B73E40A1C95826F30B7D41E92A5C608B1F7D34`,elementIdentifier:`age_over_18`,elementValue:!0},c=`D8185860A4686469676573744944136672616E646F6D58206F2C81D90B3A475E08C62F19D5B73E40A1C95826F30B7D41E92A5C608B1F7D3471656C656D656E744964656E7469666965726B6167655F6F7665725F31386C656C656D656E7456616C7565F5`,l=`069A5391F5F413773362A2F744DDF93ADD64C7955079E8C39460E7EB537A7D91`,u=[{id:`salt`,label:`The random part`,note:`Both formats put a random value in front of the claim, so that two people who are both over eighteen do not carry the same bytes for it. Sixteen bytes of it is a recommendation in one, and in clause 9.1.2.5 of the other it is a shall.`},{id:`name`,label:`The claim name`,note:`The same fact under two names. The credential you took apart says is_over_18, the illustrative claim in the SD-JWT VC draft. The standard defines age_over_18 in its clause 7.2.5, one of a family of age attestations.`},{id:`value`,label:`The value`,note:`The same answer. One is the word true spelled out in text, the other is a single byte, which is how CBOR says it.`},{id:`handle`,label:`The number that matches it up`,note:`Only one column lights up. mDoc numbers each element so a reader can find the right hash for it, and clause 9.1.2.4 asks issuers to keep those numbers uncorrelated between credentials. SD-JWT VC has nothing here: the hash is its own handle.`},{id:`wrapper`,label:`How it is written out`,note:`One writes the list out as text and encodes it; the other wraps the bytes in tag 24. Both for the same reason: the hash is taken over the written out form, so whoever holds the credential keeps those exact bytes and never rebuilds them.`},{id:`digest`,label:`The hash that gets signed`,note:`One hash per claim, taken over the written out form and not over the values inside it. SD-JWT VC prints it in base64url and mDoc keeps it as raw bytes, which is why one column is longer than the other for the same thirty two bytes.`}],d=[{format:`sd-jwt-vc`,title:`SD-JWT VC`,caption:`One disclosure out of the credential you have already taken apart.`,labels:{notation:`The claim, as a list of three things:`,serialised:`Written out and encoded. These exact characters are the disclosure:`,digest:`Its hash, which is the only part the issuer signs:`},notation:[{text:`[`},{text:`"${i.is_over_18.salt}"`,part:`salt`},{text:`, `},{text:`"is_over_18"`,part:`name`},{text:`, `},{text:`true`,part:`value`},{text:`]`}],serialised:[{text:i.is_over_18.disclosure,part:`wrapper`}],digest:[{text:i.is_over_18.digest,part:`digest`}]},{format:`mdoc`,title:`mDoc`,caption:`One data element out of a mobile driving licence, in the notation the standard uses for its own examples.`,labels:{notation:`The claim, as a map of four entries:`,serialised:`Written out as bytes, printed here as hexadecimal:`,digest:`Its hash, which is the only part the issuer signs:`},notation:[{text:`24(<< `,part:`wrapper`},{text:`{
  "digestID": `},{text:String(s.digestId),part:`handle`},{text:`,
  "random": `},{text:`h'${s.random}'`,part:`salt`},{text:`,
  "elementIdentifier": `},{text:`"${s.elementIdentifier}"`,part:`name`},{text:`,
  "elementValue": `},{text:String(s.elementValue),part:`value`},{text:`
}`},{text:` >>)`,part:`wrapper`}],serialised:[{text:c,part:`wrapper`}],digest:[{text:l,part:`digest`}]}],f=n(),p=`Nothing picked yet. Where a column stays dark, that format does not have the part at all.`;function m({className:e,segments:t,picked:n}){return(0,f.jsx)(`pre`,{className:`fc-bytes ${e}`,children:t.map((e,t)=>n!==null&&e.part===n?(0,f.jsx)(`mark`,{className:`fc-mark`,children:e.text},t):(0,f.jsx)(`span`,{children:e.text},t))})}function h(){let[e,n]=(0,a.useState)(null),r=u.find(t=>t.id===e)?.note??p;return(0,f.jsxs)(`div`,{className:`fc-root`,children:[(0,f.jsx)(`style`,{children:o}),(0,f.jsx)(`p`,{className:`fc-lede`,children:`The same claim about the same person, written out in both formats. Pick a part and it lights up in both columns.`}),(0,f.jsx)(`div`,{className:`fc-parts`,role:`group`,"aria-label":`Parts of the claim`,children:u.map(t=>(0,f.jsx)(`button`,{type:`button`,className:`fc-part`,"aria-pressed":e===t.id,onClick:()=>n(e===t.id?null:t.id),children:t.label},t.id))}),(0,f.jsx)(`p`,{className:`fc-note`,"aria-live":`polite`,children:r}),(0,f.jsx)(`div`,{className:`fc-panes`,children:d.map(t=>(0,f.jsxs)(`section`,{className:`fc-pane`,"data-format":t.format,children:[(0,f.jsx)(`h3`,{children:t.title}),(0,f.jsx)(`p`,{className:`fc-caption`,children:t.caption}),(0,f.jsx)(`p`,{className:`fc-label`,children:t.labels.notation}),(0,f.jsx)(m,{className:`fc-notation`,segments:t.notation,picked:e}),(0,f.jsx)(`p`,{className:`fc-label`,children:t.labels.serialised}),(0,f.jsx)(m,{className:`fc-serialised`,segments:t.serialised,picked:e}),(0,f.jsx)(`p`,{className:`fc-label`,children:t.labels.digest}),(0,f.jsx)(m,{className:`fc-digest`,segments:t.digest,picked:e})]},t.format))}),(0,f.jsx)(`div`,{className:`fc-badge-row`,children:(0,f.jsx)(t,{grade:`scripted`})})]})}export{h as FormatComparison,h as default};