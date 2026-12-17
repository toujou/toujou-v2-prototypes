const c={title:"COMPONENTS/Blockquote/Blockquote",argTypes:{direction:{table:{category:"Blockquote settings",defaultValue:{summary:"vertical"}},name:"Direction",description:"Set the blockquote's direction",options:["vertical","horizontal"],control:{type:"radio"},required:!0},elementDesign:{table:{category:"Blockquote settings",defaultValue:{summary:"default"}},name:"Element design",description:"Set the blockquote's element design",options:["default","primary","secondary","inverted"],control:{type:"radio"},required:!0}}},t=e=>`
        <toujou-blockquote role="figure" class="blockquote" blockquote-direction="${e.direction}" element-design="${e.elementDesign}">
            <a href="#" class="blockquote__image-link" slot="image">
                <img slot="image" class="blockquote__image" src="https://picsum.photos/200/200" alt="quote image" />
            </a>
            <blockquote slot="quote" class="blockquote__blockquote">
                <div class="blockquote__content">
                    <p>Before you criticize someone, <a href="#">you should walk a mile</a> in their shoes. That way when you criticize them, you are a mile away from them and you have their shoes.</p>
                </div>
            </blockquote>
            <figcaption slot="author" class="blockquote__author">Jack Handey</figcaption>
        </toujou-blockquote>
    `,r=e=>`
        <main>
            <toujou-blockquote-grid class="blockquote-grid" blockquote-grid-count="1">
                ${t(e)}
            </toujou-blockquote-grid>

            <section class="chapter" background-color="primary">
                <toujou-blockquote-grid class="blockquote-grid" blockquote-grid-count="1">
                    ${t(e)}
                </toujou-blockquote-grid>
            </section>
        </main>
    `,o=r.bind({});o.args={direction:"vertical",elementDesign:"default"};const u=["Blockquote"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`(args: BlockquoteStoryProps) => {
    return \`
        <main>
            <toujou-blockquote-grid class="blockquote-grid" blockquote-grid-count="1">
                \${blockquoteComponent(args)}
            </toujou-blockquote-grid>

            <section class="chapter" background-color="primary">
                <toujou-blockquote-grid class="blockquote-grid" blockquote-grid-count="1">
                    \${blockquoteComponent(args)}
                </toujou-blockquote-grid>
            </section>
        </main>
    \`;
}`,...o.parameters?.docs?.source}}};const l=Object.freeze(Object.defineProperty({__proto__:null,Blockquote:o,__namedExportsOrder:u,default:c},Symbol.toStringTag,{value:"Module"}));export{l as B};
