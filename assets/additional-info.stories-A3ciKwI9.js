const i={title:"COMPONENTS/Additional Info",argTypes:{noMargins:{table:{category:"Additional Info Settings"},name:"No margins",description:"Render the element without any margins",control:{type:"boolean"},required:!0}}},e=n=>`
        <p class="additional-info" ${n.noMargins?"no-margins":""}>
            <toujou-icon class="icon" icon-name="campaign" icon-size="m" icon-color="font"></toujou-icon>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi, assumenda commodi corporis dicta, dolorum eos exercitationem hic!
        </p>   
    `,o=e.bind({});o.args={noMargins:!1};const t=["AdditionalInfo"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`(args: AdditionalInfoProps) => {
    return \`
        <p class="additional-info" \${args.noMargins ? 'no-margins' : ''}>
            <toujou-icon class="icon" icon-name="campaign" icon-size="m" icon-color="font"></toujou-icon>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi, assumenda commodi corporis dicta, dolorum eos exercitationem hic!
        </p>   
    \`;
}`,...o.parameters?.docs?.source}}};const a=Object.freeze(Object.defineProperty({__proto__:null,AdditionalInfo:o,__namedExportsOrder:t,default:i},Symbol.toStringTag,{value:"Module"}));export{a as A};
