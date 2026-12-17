const t={title:"COMPONENTS/Exit Warning"},i="${secondsRemaining}",n="${targetUrl}",a=()=>`
        <h1>EXIT WARNING</h1>
        <p>click on this <a href="https://www.google.com" target="toujou-exit-warning">link</a> to "leave the page" and open the exit warning</p>

        <exit-warning title="Sie sind dabei die Seite zu verlassen">
            <template>
                <span id="c283"></span>
                <p>Sie werden in <strong>${i} Sekunden</strong> auf die Seite <a href="${n}">${n}</a> weitergeleitet. Wenn Sie dies abbrechen wollen, schließen Sie dieses Popup.</p>
            </template>
        </exit-warning>
    `,e=a.bind({}),r=["ExitWarning"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
    return \`
        <h1>EXIT WARNING</h1>
        <p>click on this <a href="https://www.google.com" target="toujou-exit-warning">link</a> to "leave the page" and open the exit warning</p>

        <exit-warning title="Sie sind dabei die Seite zu verlassen">
            <template>
                <span id="c283"></span>
                <p>Sie werden in <strong>\${secondsRemainingVar} Sekunden</strong> auf die Seite <a href="\${targetUrlVar}">\${targetUrlVar}</a> weitergeleitet. Wenn Sie dies abbrechen wollen, schließen Sie dieses Popup.</p>
            </template>
        </exit-warning>
    \`;
}`,...e.parameters?.docs?.source}}};const s=Object.freeze(Object.defineProperty({__proto__:null,ExitWarning:e,__namedExportsOrder:r,default:t},Symbol.toStringTag,{value:"Module"}));export{s as E};
