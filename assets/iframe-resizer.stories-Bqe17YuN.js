const r={title:"COMPONENTS/IframeResizer/Iframe Resizer"},i=()=>`
        <h1>toujou-iframe-resizer</h1>
        <p>Test if the iframes grows to correct size after some mock content is loaded. Content will load in 3s.</p>

        <h4><span style="color: tomato;">Without</span> the toujou-iframe-resizer</h4>
        <iframe
            src='/iframe.html?viewMode=story&id=components-iframeresizer--iframe-resizer-mock-iframe'
            width="100%"
            height="100%"
            scrolling="yes"
            style="border: 0;"
            title="iframe without resizer">
        </iframe>

        <br>
        <br>
        <br>

        <h4><span style="color: mediumseagreen;">With</span> the toujou-iframe-resizer</h4>
        <toujou-iframe-resizer>
             <iframe
                src='/iframe.html?viewMode=story&id=components-iframeresizer--iframe-resizer-mock-iframe'
                width="100%"
                height="100%"
                scrolling="yes"
                style="border: 0;"
                title="iframe with resizer">
            </iframe>
        </toujou-iframe-resizer>
    `,e=i.bind({}),t=["IframeResizer"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
    return \`
        <h1>toujou-iframe-resizer</h1>
        <p>Test if the iframes grows to correct size after some mock content is loaded. Content will load in 3s.</p>

        <h4><span style="color: tomato;">Without</span> the toujou-iframe-resizer</h4>
        <iframe
            src='/iframe.html?viewMode=story&id=components-iframeresizer--iframe-resizer-mock-iframe'
            width="100%"
            height="100%"
            scrolling="yes"
            style="border: 0;"
            title="iframe without resizer">
        </iframe>

        <br>
        <br>
        <br>

        <h4><span style="color: mediumseagreen;">With</span> the toujou-iframe-resizer</h4>
        <toujou-iframe-resizer>
             <iframe
                src='/iframe.html?viewMode=story&id=components-iframeresizer--iframe-resizer-mock-iframe'
                width="100%"
                height="100%"
                scrolling="yes"
                style="border: 0;"
                title="iframe with resizer">
            </iframe>
        </toujou-iframe-resizer>
    \`;
}`,...e.parameters?.docs?.source}}};const o=Object.freeze(Object.defineProperty({__proto__:null,IframeResizer:e,__namedExportsOrder:t,default:r},Symbol.toStringTag,{value:"Module"}));export{o as I};
