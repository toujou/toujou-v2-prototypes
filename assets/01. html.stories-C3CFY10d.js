const i={title:"COMPONENTS/HTML",parameters:{layout:"fullwidth"},argTypes:{isFullwidth:{table:{category:"html container Settings",defaultValue:{summary:"false"}},name:"Is fullwidth",description:"Toggle between fullwidth and content width",control:{type:"boolean"},required:!0}}},o=t=>`
        <main>
            <toujou-html-container class="html-container" ${t.isFullwidth?"fullwidth":""}>
                <div style="border: 3px dashed lightcoral; padding: 2rem;">
                    <h1>Hello</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                </div>
            </toujou-html-container>
        </main>
    `,e=o.bind({});e.args={isFullwidth:!1};const a=["HTML"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`(args: HtmlStoryProps) => {
    return \`
        <main>
            <toujou-html-container class="html-container" \${args.isFullwidth ? 'fullwidth' : ''}>
                <div style="border: 3px dashed lightcoral; padding: 2rem;">
                    <h1>Hello</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                </div>
            </toujou-html-container>
        </main>
    \`
}`,...e.parameters?.docs?.source}}};const n=Object.freeze(Object.defineProperty({__proto__:null,HTML:e,__namedExportsOrder:a,default:i},Symbol.toStringTag,{value:"Module"}));export{n as S};
