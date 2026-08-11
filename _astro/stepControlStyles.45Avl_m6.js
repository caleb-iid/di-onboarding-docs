import{t as e}from"./react.CyOsqXVf.js";var t=e();function n(e){let[n,r]=(0,t.useState)(0);if(e.length===0)throw Error(`useStepMachine was handed an empty script. There is no step to show.`);let i=Math.min(n,e.length-1);return{step:e[i],index:i,count:e.length,atStart:i===0,atEnd:i===e.length-1,next:()=>r(e=>e+1),back:()=>r(e=>Math.max(e-1,0)),goTo:t=>r(Math.max(0,Math.min(t,e.length-1))),reset:()=>r(0)}}var r=`
.wt-count { margin: 0; margin-left: auto; color: var(--sl-color-gray-3); }

.wt-undo {
	border: 1px solid var(--sl-color-gray-4);
	border-radius: 0.4rem;
	background: var(--sl-color-bg);
	padding: 0.25rem 0.6rem;
	color: var(--sl-color-text);
	font: inherit;
	font-size: var(--sl-text-xs);
	cursor: pointer;
}
.wt-undo:disabled { opacity: 0.45; cursor: default; }
.wt-undo:focus-visible { outline: 2px solid var(--sl-color-accent-high); outline-offset: 2px; }
`;export{n,r as t};