const n={title:"COMPONENTS/Snackbar",argTypes:{snackbarVariant:{table:{category:"Snackbar settings",defaultValue:{summary:"info"}},name:"Snackbar variant",description:"Set the snackbar variant style",options:["info","success","warning","error"],control:{type:"radio"},required:!0},snackbarType:{table:{category:"Snackbar settings",defaultValue:{summary:"auto"}},name:"Snackbar type",description:"Set the snackbar type",options:["auto","action"],control:{type:"radio"},required:!0},snackbarDuration:{table:{category:"Snackbar settings"},name:"Snackbar duration",description:"Set the snackbar visibility duration",control:{type:"number"},required:!0}}};function s(t,r,e){return new CustomEvent("toujou-add-snackbar",{bubbles:!0,composed:!0,detail:{message:"welcome to the bonus page!",type:r,buttonText:"ok",duration:e,variant:t}})}const o=t=>(window.addEventListener("click",r=>{const e=r.target;e.getAttribute("id")==="snackbarTriggerButton"&&e.dispatchEvent(s(t.snackbarVariant,t.snackbarType,t.snackbarDuration))}),`
        <button id="snackbarTriggerButton" class="button">Show snackbar</button>
        <toujou-snackbar class="snackbar" visible aria-live="assertive" tabindex="-1"></toujou-snackbar>
    `),a=o.bind({});a.args={snackbarVariant:"info",snackbarType:"auto",snackbarDuration:4e3};const c=["Snackbar"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`(args: SnackbarStoryProps) => {
    window.addEventListener('click', (event: Event) => {
        const clickTarget = event.target as HTMLElement;
        if (clickTarget.getAttribute('id') === "snackbarTriggerButton") {
            clickTarget.dispatchEvent(createEvent(args.snackbarVariant, args.snackbarType, args.snackbarDuration));
        }
    })
    return \`
        <button id="snackbarTriggerButton" class="button">Show snackbar</button>
        <toujou-snackbar class="snackbar" visible aria-live="assertive" tabindex="-1"></toujou-snackbar>
    \`;
}`,...a.parameters?.docs?.source}}};const i=Object.freeze(Object.defineProperty({__proto__:null,Snackbar:a,__namedExportsOrder:c,default:n},Symbol.toStringTag,{value:"Module"}));export{i as S};
