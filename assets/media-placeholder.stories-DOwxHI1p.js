const o={title:"COMPONENTS/MediaPlaceholder",argTypes:{mediaType:{table:{category:"Single media settings"},name:"Media type",description:"Choose media type to display",options:["image","video","audio"],control:{type:"radio"},required:!0}}},d=a=>`
        <main>
            <div class="demo-media-placeholder-container">
                <toujou-media-placeholder media-type="${a.mediaType}" class="media-placeholder"></toujou-media-placeholder>
            </div>
        </main>
    `,e=d.bind({});e.args={mediaType:"image"};const r=["MediaPlaceholder"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`(args: MediaPlaceholdderStoryProps) => {
    return \`
        <main>
            <div class="demo-media-placeholder-container">
                <toujou-media-placeholder media-type="\${args.mediaType}" class="media-placeholder"></toujou-media-placeholder>
            </div>
        </main>
    \`;
}`,...e.parameters?.docs?.source}}};const i=Object.freeze(Object.defineProperty({__proto__:null,MediaPlaceholder:e,__namedExportsOrder:r,default:o},Symbol.toStringTag,{value:"Module"}));export{i as M};
