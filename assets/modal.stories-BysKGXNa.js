const t={title:"COMPONENTS/Modal"},e=()=>`
        <h1>MODAL</h1>
        <p>click on this <a href="iframe.html?viewMode=story&id=tests-modal-content--modal-content" target="toujou-modal">link</a> to open the content of the "Modal Content" page on a modal window.</p>
    `,o=e.bind({}),n=["Modal"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`() => {
    return \`
        <h1>MODAL</h1>
        <p>click on this <a href="iframe.html?viewMode=story&id=tests-modal-content--modal-content" target="toujou-modal">link</a> to open the content of the "Modal Content" page on a modal window.</p>
    \`;
}`,...o.parameters?.docs?.source}}};const a=Object.freeze(Object.defineProperty({__proto__:null,Modal:o,__namedExportsOrder:n,default:t},Symbol.toStringTag,{value:"Module"}));export{a as M};
