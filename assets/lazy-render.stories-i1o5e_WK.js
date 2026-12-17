const r={title:"COMPONENTS/Lazy Render",parameters:{layout:"fullscreen"}},n=()=>`
        <h1>Lazy render</h1>
        <p>This p element has been placed normally in the DOM</p>
        <toujou-lazy-render>
            <template>
                <p>This p element comes from inside the toujou-lazy-render element.</p>
            </template>
        </toujou-lazy-render>
    `,e=n.bind({}),t=["LazyRender"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
    return \`
        <h1>Lazy render</h1>
        <p>This p element has been placed normally in the DOM</p>
        <toujou-lazy-render>
            <template>
                <p>This p element comes from inside the toujou-lazy-render element.</p>
            </template>
        </toujou-lazy-render>
    \`;
}`,...e.parameters?.docs?.source}}};const a=Object.freeze(Object.defineProperty({__proto__:null,LazyRender:e,__namedExportsOrder:t,default:r},Symbol.toStringTag,{value:"Module"}));export{a as L};
