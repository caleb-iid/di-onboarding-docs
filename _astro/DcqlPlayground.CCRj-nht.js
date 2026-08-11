import{t as e}from"./react.CyOsqXVf.js";import{n as t,r as n}from"./badgeStyles.Cpre6BPF.js";import{i as r,n as i,t as a}from"./national-id-credential.BpdMrnoS.js";import{t as o}from"./playgroundStyles.ByDC1zkd.js";var s=e(),c=`
.dq-label {
	margin-top: 0.75rem;
	display: block;
	font-weight: 600;
}

/* The one control on the page a reader types into. Monospace, because what is in
   it is a document with a shape, and tall enough to hold the whole of the query
   the page opens with: a box that scrolls its own contents hides the line the
   reader is about to edit. */
.dq-query {
	margin-top: 0.4rem;
	width: 100%;
	box-sizing: border-box;
	font-family: var(--sl-font-mono);
	font-size: var(--sl-text-xs);
	line-height: 1.5;
	tab-size: 2;
	color: var(--sl-color-white);
	background: var(--sl-color-gray-6);
	border: 1px solid var(--sl-color-gray-5);
	border-radius: 0.25rem;
	padding: 0.5rem 0.6rem;
	resize: vertical;
}

.dq-query:focus-visible {
	outline: 2px solid var(--sl-color-text-accent);
	outline-offset: 1px;
}

/* Two lines tall whether it is saying yes or saying what is wrong, because a
   message that grew from one line to two would move the wallet under it while
   the reader was typing. Page 3's code entry hint settled this. */
.dq-verdict {
	margin-top: 0.5rem;
	min-height: 2.8em;
	font-size: var(--sl-text-sm);
	border-left: 3px solid var(--sl-color-green);
	padding-left: 0.6rem;
}

.dq-verdict[data-valid='false'] {
	border-left-color: var(--sl-color-orange);
	font-weight: 600;
}

.dq-controls {
	margin-top: 0.6rem;
	display: flex;
	flex-wrap: wrap;
	gap: 0.5rem;
}

.dq-preset {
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

.dq-preset:hover {
	border-color: var(--sl-color-text-accent);
}

.dq-cards,
.dq-answers {
	margin-top: 0.75rem;
	padding-left: 0;
	list-style: none;
}

.dq-card,
.dq-answer {
	margin-top: 0.75rem;
	border: 1px solid var(--sl-color-gray-5);
	border-radius: 0.35rem;
	padding: 0.6rem 0.75rem;
}

.dq-card-name {
	margin-top: 0;
	font-weight: 600;
}

.dq-card-note {
	margin-top: 0.5rem;
	font-size: var(--sl-text-sm);
	color: var(--sl-color-gray-2);
}

.dq-card-claims,
.dq-disclosed {
	margin-top: 0.4rem;
	padding-left: 0;
	list-style: none;
	display: flex;
	flex-wrap: wrap;
	gap: 0.35rem;
}

.dq-card-claims li,
.dq-disclosed li {
	margin-top: 0;
	font-family: var(--sl-font-mono);
	font-size: var(--sl-text-xs);
	background: var(--sl-color-gray-6);
	border: 1px solid var(--sl-color-gray-5);
	border-radius: 0.25rem;
	padding: 0.15rem 0.45rem;
}

.dq-outcome {
	margin-top: 0.5rem;
	font-weight: 600;
	border-left: 3px solid var(--sl-color-orange);
	padding-left: 0.6rem;
}

.dq-outcome[data-satisfied='true'] {
	border-left-color: var(--sl-color-green);
}

.dq-answer[data-matched='false'] {
	opacity: 0.7;
}

.dq-answer-id {
	margin-top: 0;
	font-family: var(--sl-font-mono);
	font-size: var(--sl-text-xs);
	color: var(--sl-color-gray-2);
}

.dq-answer-note {
	margin-top: 0.35rem;
}
`;function l(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function u(e){let t;try{t=JSON.parse(e)}catch{return{ok:!1,problem:`This is not valid text for a query yet.`}}if(!l(t))return{ok:!1,problem:`A query is an object with a credentials member in it.`};let n=t.credentials;if(!Array.isArray(n)||n.length===0)return{ok:!1,problem:`credentials is required and has to be a list with at least one query in it.`};let r=[],i=new Set;for(let e of n){let t=f(e);if(!t.ok)return t;if(i.has(t.query.id))return{ok:!1,problem:`Two credential queries both call themselves ${t.query.id}.`};i.add(t.query.id),r.push(t.query)}let a=d(t.credential_sets,i);return a.ok?{ok:!0,query:{credentials:r,...a.sets?{credential_sets:a.sets}:{}}}:{ok:!1,problem:a.problem}}function d(e,t){if(e===void 0)return{ok:!0};if(!Array.isArray(e)||e.length===0)return{ok:!1,problem:`credential_sets is a list with at least one set in it.`};let n=[];for(let r of e){if(!l(r))return{ok:!1,problem:`Every credential set is an object with options in it.`};let e=r.options;if(!Array.isArray(e)||e.length===0)return{ok:!1,problem:`Every credential set needs options, and at least one.`};for(let n of e){if(!Array.isArray(n)||n.length===0)return{ok:!1,problem:`Every option in a credential set lists credential query ids.`};for(let e of n)if(typeof e!=`string`||!t.has(e))return{ok:!1,problem:`A credential set names ${String(e)}, and no credential query has that id.`}}let i=r.required;if(i!==void 0&&typeof i!=`boolean`)return{ok:!1,problem:`required on a credential set is true or false.`};n.push({options:e,...typeof i==`boolean`?{required:i}:{}})}return{ok:!0,sets:n}}function f(e){if(!l(e))return{ok:!1,problem:`Every entry in credentials is an object.`};let t=e.id;if(typeof t!=`string`||t.length===0)return{ok:!1,problem:`Every credential query needs an id, and it is a string.`};let n=e.format;if(typeof n!=`string`||n.length===0)return{ok:!1,problem:`The credential query ${t} needs a format.`};let r=e.meta;if(!l(r))return{ok:!1,problem:`The credential query ${t} needs a meta member, even an empty one.`};let i=r.vct_values;if(n===`dc+sd-jwt`&&(!Array.isArray(i)||i.length===0||!i.every(e=>typeof e==`string`)))return{ok:!1,problem:`The credential query ${t} asks for dc+sd-jwt, so meta needs vct_values with at least one type in it.`};let a=r.doctype_value;if(n===`mso_mdoc`&&(typeof a!=`string`||a.length===0))return{ok:!1,problem:`The credential query ${t} asks for mso_mdoc, so meta needs doctype_value naming one document type.`};let o=m(e.claims,t,n);if(!o.ok)return{ok:!1,problem:o.problem};let s=p(e.claim_sets,o.claims,t);if(!s.ok)return{ok:!1,problem:s.problem};let c=e.multiple;return c!==void 0&&typeof c!=`boolean`?{ok:!1,problem:`multiple on ${t} is true or false.`}:{ok:!0,query:{id:t,format:n,meta:{...Array.isArray(i)?{vct_values:i}:{},...typeof a==`string`?{doctype_value:a}:{}},...o.claims?{claims:o.claims}:{},...s.claimSets?{claim_sets:s.claimSets}:{},...typeof c==`boolean`?{multiple:c}:{}}}}function p(e,t,n){if(e===void 0)return{ok:!0};if(!t)return{ok:!1,problem:`claim_sets on ${n} names claims, so it cannot be there without a claims list.`};if(!Array.isArray(e)||e.length===0)return{ok:!1,problem:`claim_sets on ${n} is a list of alternatives, best first.`};let r=new Set(t.map(e=>e.id).filter(e=>e!==void 0)),i=[];for(let t of e){if(!Array.isArray(t)||t.length===0)return{ok:!1,problem:`Every option in claim_sets on ${n} lists claim ids.`};for(let e of t)if(typeof e!=`string`||!r.has(e))return{ok:!1,problem:`claim_sets on ${n} names ${String(e)}, and no claim has that id.`};i.push(t)}return{ok:!0,claimSets:i}}function m(e,t,n){if(e===void 0)return{ok:!0};if(!Array.isArray(e)||e.length===0)return{ok:!1,problem:`claims on ${t} is a list with at least one claim in it, or it is left out.`};let r=[];for(let i of e){if(!l(i))return{ok:!1,problem:`Every claim in ${t} is an object with a path in it.`};let e=i.path;if(!Array.isArray(e)||e.length===0)return{ok:!1,problem:`Every claim in ${t} needs a path, and a path is a list with at least one step in it.`};let a=e.length===2&&e.every(e=>typeof e==`string`);if(n===`mso_mdoc`&&!a)return{ok:!1,problem:`A path into an mso_mdoc credential in ${t} is exactly two names, a namespace and then an element inside it.`};for(let t of e)if(typeof t!=`string`&&t!==null&&!(typeof t==`number`&&Number.isInteger(t)&&t>=0))return{ok:!1,problem:`A path step is a name, a position from zero up, or null for every element. ${JSON.stringify(t)} is none of those.`};let o=i.values;if(o!==void 0&&(!Array.isArray(o)||o.length===0||!o.every(e=>typeof e==`string`||typeof e==`number`||typeof e==`boolean`)))return{ok:!1,problem:`values in ${t} is a list of plain values the claim is allowed to have.`};let s=i.id;if(s!==void 0&&typeof s!=`string`)return{ok:!1,problem:`A claim id in ${t} is a string.`};r.push({path:e,...typeof s==`string`?{id:s}:{},...o===void 0?{}:{values:o}})}return{ok:!0,claims:r}}function h(e,t){let n=[e];for(let e of t){let t=[];for(let r of n){if(typeof e==`string`){if(!l(r)||!(e in r))return{ok:!1,problem:`there is no ${e} in it.`};let n=r[e];n!==void 0&&t.push(n);continue}if(!Array.isArray(r))return{ok:!1,problem:`${e===null?`null`:e} only steps into a list, and this is not one.`};if(e===null){t.push(...r);continue}let n=r[e];if(n===void 0)return{ok:!1,problem:`there is nothing at position ${e} in that list.`};t.push(n)}n=t}return n.length===0?{ok:!1,problem:`That path selects nothing.`}:{ok:!0,values:n}}function g(e,t){let n=new Map(e.credentials.map(e=>[e.id,_(e,t)])),r=e=>(n.get(e)?.answers.length??0)>0,i=new Set,a=!0;if(e.credential_sets)for(let t of e.credential_sets){let e=t.options.find(e=>e.every(r));if(e)for(let t of e)i.add(t);else t.required!==!1&&(a=!1)}else{for(let t of e.credentials)i.add(t.id);a=e.credentials.every(e=>r(e.id))}let o=e.credentials.map(e=>{let t=n.get(e.id),r=t?.answers??[],o=n=>({queryId:e.id,matched:!1,answers:[],note:r.length>0?n:t?.note??`Nothing in this wallet answers this query.`});return a?!i.has(e.id)||r.length===0?o(`The request was answered another way, so this one is not sent.`):{queryId:e.id,matched:!0,answers:r,note:t?.note??``}:o(`This one would have answered, and it is held back with the rest.`)});return{satisfied:a,credentials:o,note:a?`The wallet can answer this request.`:`The wallet cannot answer everything this request requires, so it sends nothing at all.`}}function _(e,t){let n=t.filter(t=>t.format===e.format&&(e.meta.vct_values??[]).includes(t.vct));if(n.length===0)return{answers:[],note:`Nothing in this wallet is of the type this query asks for.`};let r=[],i=``;for(let t of n){let n=v(e,t);if(!n.ok){i===``&&(i=`${t.label} is the right type, but ${n.problem}`);continue}if(r.push({credentialId:t.id,label:t.label,disclosed:n.disclosed}),e.multiple!==!0)break}if(r.length===0)return{answers:r,note:i===``?`Nothing in this wallet answers this query.`:i};let a=r.reduce((e,t)=>e+t.disclosed.length,0);return{answers:r,note:`${r.map(e=>e.label).join(` and `)} answers this, giving up ${a} claim${a===1?``:`s`}.`}}function v(e,t){let n=e.claims;if(!n)return{ok:!0,disclosed:[]};if(!e.claim_sets)return y(n,t);for(let r of e.claim_sets){let e=y(n.filter(e=>e.id!==void 0&&r.includes(e.id)),t);if(e.ok)return e}return{ok:!1,problem:`none of the claim sets can be satisfied out of it.`}}function y(e,t){let n=[];for(let r of e){let e=h(t.claims,r.path);if(!e.ok)return{ok:!1,problem:e.problem};for(let t of e.values){if(r.values&&!r.values.some(e=>e===t))return{ok:!1,problem:`the value it holds for ${b(r.path)} is not one this query will take.`};n.push({path:r.path,value:t})}}return{ok:!0,disclosed:n}}function b(e){return e.map(e=>e===null?`every element`:String(e)).join(` then `)}function x(e){function t(e,n){return Object.entries(e).flatMap(([e,r])=>l(r)?t(r,[...n,e]):[[...n,e]])}return t(e,[])}var S=`{
  "credentials": [
    {
      "id": "age_check",
      "format": "dc+sd-jwt",
      "meta": {
        "vct_values": ["https://credentials.example.com/identity_credential"]
      },
      "claims": [
        { "path": ["age_over_18"] }
      ]
    }
  ]
}`,C=`{
  "credentials": [
    {
      "id": "age_check",
      "format": "dc+sd-jwt",
      "meta": {
        "vct_values": ["${r}"]
      },
      "claims": [
        { "path": ["is_over_18"] }
      ]
    }
  ]
}`,w=Object.fromEntries(a.map(e=>[e,i[e].wire])),T=[{id:`national-id`,label:`National identity credential`,format:`dc+sd-jwt`,vct:r,claims:w},{id:`proof-of-address`,label:`Proof of address`,format:`dc+sd-jwt`,vct:`https://issuer.example.gov.za/credentials/address/v1`,claims:{address:{street:`12 Loop Street`,city:`Cape Town`,postal_code:`8001`},issued_by:`City of Cape Town`,valid_from:`2026-01-31`}}],E=n();function D(e){return`{\n${e.map(e=>`  "${e.queryId}": [\n${e.credentials.map(e=>`    "<${e}, with the disclosures listed above>"`).join(`,
`)}\n  ]`).join(`,
`)}\n}`}function O(){let[e,n]=(0,s.useState)(S),r=u(e),i=r.ok?g(r.query,T):null,a=(i?.credentials??[]).filter(e=>e.matched).map(e=>({queryId:e.queryId,credentials:e.answers.map(e=>e.label)}));return(0,E.jsxs)(`div`,{className:`pg-root dq-root`,children:[(0,E.jsx)(`style`,{children:`${o}${c}`}),(0,E.jsx)(`p`,{className:`pg-lede`,children:`This is the query out of the request above, on its own and editable. Change it and the wallet under it answers again straight away. Nothing is signed and no key is involved: what runs is the matching rules, the same ones a real wallet runs.`}),(0,E.jsxs)(`section`,{className:`pg-panel`,children:[(0,E.jsx)(`h3`,{children:`The query`}),(0,E.jsx)(`label`,{className:`dq-label`,htmlFor:`dq-query`,children:`The query the store sent`}),(0,E.jsx)(`textarea`,{id:`dq-query`,className:`dq-query`,value:e,onChange:e=>n(e.target.value),rows:13,spellCheck:!1,autoCapitalize:`off`,autoCorrect:`off`}),(0,E.jsx)(`p`,{className:`dq-verdict`,"data-valid":r.ok,role:`status`,"aria-live":`polite`,children:r.ok?`This is a valid query. Whether anything answers it is the panel below.`:r.problem}),(0,E.jsxs)(`div`,{className:`dq-controls`,children:[(0,E.jsx)(`button`,{type:`button`,className:`dq-preset`,onClick:()=>n(C),children:`Point it at this wallet`}),(0,E.jsx)(`button`,{type:`button`,className:`dq-preset`,onClick:()=>n(S),children:`Back to the query in the specification`})]})]}),(0,E.jsxs)(`section`,{className:`pg-panel`,children:[(0,E.jsx)(`h3`,{children:`The wallet it is matched against`}),(0,E.jsx)(`p`,{children:`Two credentials, and every claim in them written as the path that reaches it. A query is normally written against a wallet nobody can see, which is most of what makes writing one hard, so this page shows it.`}),(0,E.jsx)(`ul`,{className:`dq-cards`,children:T.map(e=>(0,E.jsxs)(`li`,{className:`dq-card`,"data-credential":e.id,children:[(0,E.jsx)(`p`,{className:`dq-card-name`,children:e.label}),(0,E.jsx)(`p`,{className:`dq-card-note`,children:`Its type, which is what vct_values has to name:`}),(0,E.jsx)(`pre`,{className:`pg-bytes`,children:e.vct}),(0,E.jsx)(`p`,{className:`dq-card-note`,children:`What a path can reach inside it:`}),(0,E.jsx)(`ul`,{className:`dq-card-claims`,children:x(e.claims).map(e=>(0,E.jsx)(`li`,{children:b(e)},b(e)))})]},e.id))})]}),(0,E.jsxs)(`section`,{className:`pg-panel`,children:[(0,E.jsx)(`h3`,{children:`What the wallet would send back`}),(0,E.jsx)(`p`,{className:`dq-outcome`,"data-satisfied":i?.satisfied===!0,role:`status`,"aria-live":`polite`,children:i?i.note:`There is nothing to match yet, because what is in the box is not a query.`}),i&&(0,E.jsx)(`ul`,{className:`dq-answers`,children:i.credentials.map(e=>(0,E.jsxs)(`li`,{className:`dq-answer`,"data-query":e.queryId,"data-matched":e.matched,children:[(0,E.jsx)(`p`,{className:`dq-answer-id`,children:e.queryId}),(0,E.jsx)(`p`,{className:`dq-answer-note`,children:e.note}),e.answers.map(e=>(0,E.jsx)(`ul`,{className:`dq-disclosed`,children:e.disclosed.map(e=>(0,E.jsxs)(`li`,{children:[b(e.path),` is `,JSON.stringify(e.value)]},b(e.path)))},e.credentialId))]},e.queryId))}),(0,E.jsx)(`p`,{children:i?.satisfied===!0?`The answer comes back under the id the query gave, and the value under it is a list. Rename the id in the box and watch the key change with it.`:`When a wallet cannot answer, what comes back is an error and not a shorter answer. Nothing about what it holds is in it.`}),(0,E.jsx)(`pre`,{className:`pg-bytes dq-response`,children:i?.satisfied===!0?D(a):`{
  "error": "access_denied"
}`})]}),(0,E.jsx)(`div`,{className:`pg-badge-row`,children:(0,E.jsx)(t,{grade:`live`})})]})}export{O as DcqlPlayground,O as default};