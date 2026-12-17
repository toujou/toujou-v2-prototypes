const i={title:"COMPONENTS/Divider",argTypes:{dividerType:{table:{category:"Divider Settings",defaultValue:{summary:"primary"}},name:"Divider type",description:"Choose between the different divider types",options:["background","primary","secondary","grey"],control:{type:"radio"},required:!0}}},d=r=>`
        <hr class="divider" divider-type="${r.dividerType}">
    `,e=d.bind({});e.args={dividerType:"primary"};const t=["Divider"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`(args: DividerStoryProps) => {
    return \`
        <hr class="divider" divider-type="\${args.dividerType}">
    \`
}`,...e.parameters?.docs?.source}}};const o=Object.freeze(Object.defineProperty({__proto__:null,Divider:e,__namedExportsOrder:t,default:i},Symbol.toStringTag,{value:"Module"}));export{o as D};
