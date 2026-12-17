const d={title:"COMPONENTS/Grid",parameters:{layout:"fullscreen"},argTypes:{type:{table:{category:"Grid settings",defaultValue:{summary:"default"}},name:"Grid type",description:"Set grid type",options:["default","medium","wide","fullwidth","ignore"],control:{type:"radio"},required:!0},numberOfColumns:{table:{category:"Grid settings",defaultValue:{summary:"default"}},name:"Number of columns",description:"Set the number of columns",options:[1,2,3,4],control:{type:"radio"},required:!0},columnsLayout:{table:{category:"Grid settings",defaultValue:{summary:"default"}},name:"Two columns layout",description:"Define layout of the grid columns",options:["default","third-right","third-left"],control:{type:"radio"},required:!0,if:{arg:"numberOfColumns",eq:2}}}},u=e=>{const t=document.createElement("toujou-grid");t.classList.add("grid","demo-grid"),t.setAttribute("number-of-columns",String(e.numberOfColumns)),t.setAttribute("grid-type",e.type),e.numberOfColumns==2&&t.setAttribute("column-layout",e.columnsLayout);for(let i=0;i<e.numberOfColumns;i++){const r=document.createElement("toujou-grid-column");r.classList.add("grid-column");const o=document.createElement("p");o.textContent=`grid--${e.type}`,o.classList.add("demo-grid__title"),r.appendChild(o),t.appendChild(r)}const l=document.createElement("main");return l.appendChild(t),l},n=u.bind({});n.args={type:"default",numberOfColumns:1,columnsLayout:"default"};const s=["Grid"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(args: GridStoryProps) => {
    const gridEl = document.createElement('toujou-grid');
    gridEl.classList.add('grid', 'demo-grid');
    gridEl.setAttribute('number-of-columns', String(args.numberOfColumns));
    gridEl.setAttribute('grid-type', args.type);
    if (args.numberOfColumns == 2) {
        gridEl.setAttribute('column-layout', args.columnsLayout);
    }

    for (let i = 0; i < args.numberOfColumns; i++) {
        const col = document.createElement('toujou-grid-column');
        col.classList.add('grid-column');

        const titleEl = document.createElement('p');
        titleEl.textContent = \`grid--\${args.type}\`;
        titleEl.classList.add('demo-grid__title');
        col.appendChild(titleEl);
        gridEl.appendChild(col);
    }

    const mainEl = document.createElement('main');
    mainEl.appendChild(gridEl);

    return mainEl;
}`,...n.parameters?.docs?.source}}};const a=Object.freeze(Object.defineProperty({__proto__:null,Grid:n,__namedExportsOrder:s,default:d},Symbol.toStringTag,{value:"Module"}));export{a as G};
