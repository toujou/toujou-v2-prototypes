const e={title:"COMPONENTS/Alert",argTypes:{alertVariant:{name:"Alert variant",description:"Set the alert variant",options:["primary","secondary","warning","error","success","info"],control:{type:"radio"},table:{category:"Alert Settings",defaultValue:{summary:"primary"}}}}},r={args:{alertVariant:"primary"},render:a=>`
    <toujou-alert
      class="alert"
      role="alert"
      alert-variant="${a.alertVariant}"
    >
      This is an alert
    </toujou-alert>
  `},t=["Alert"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
    args: {
        alertVariant: 'primary',
    },

    render: (args) => \`
    <toujou-alert
      class="alert"
      role="alert"
      alert-variant="\${args.alertVariant}"
    >
      This is an alert
    </toujou-alert>
  \`,
}`,...r.parameters?.docs?.source}}};const n=Object.freeze(Object.defineProperty({__proto__:null,Alert:r,__namedExportsOrder:t,default:e},Symbol.toStringTag,{value:"Module"}));export{n as A};
