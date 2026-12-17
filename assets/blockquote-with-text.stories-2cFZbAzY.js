const c={title:"COMPONENTS/Blockquote/Blockquote With Text",argTypes:{columnsLayout:{table:{category:"Grid settings",defaultValue:{summary:"third-right"}},name:"Two columns layout",description:"Define layout of the grid columns",options:["third-right","third-left"],control:{type:"radio"},required:!0}}};function e(){return`
        <toujou-blockquote role="figure" class="blockquote" blockquote-direction="vertical" element-design="default" is-column>
            <img slot="image" class="blockquote__image" src="https://picsum.photos/200/200" alt="quote image" />
            <blockquote slot="quote" class="blockquote__blockquote">
                <p class="blockquote__text">Before you criticize someone, you should walk a mile in their shoes. That way when you criticize them, you are a mile away from them and you have their shoes.</p>
            </blockquote>
            <figcaption slot="author" class="blockquote__author">Jack Handey</figcaption>
        </toujou-blockquote>
    `}function u(){return`
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
    `}const i=o=>`
        <toujou-grid class="grid" number-of-columns="2" grid-type="default" column-layout="${o.columnsLayout}" fullwidth>
            <toujou-grid-column class="grid-column">
                ${o.columnsLayout==="third-left"?e():u()}
            </toujou-grid-column>
            <toujou-grid-column class="grid-column">
                ${o.columnsLayout==="third-left"?u():e()}
            </toujou-grid-column>
        </toujou-grid>
    `,r=o=>`
        <main>
            ${i(o)}

            <section class="chapter" background-color="primary">
                ${i(o)}
            </section>
        </main>
    `,t=r.bind({});t.args={columnsLayout:"third-right"};const a=["BlockquoteWithText"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: BlockquoteWithTextStoryProps) => {
    return \`
        <main>
            \${blockquoteWithTextBlock(args)}

            <section class="chapter" background-color="primary">
                \${blockquoteWithTextBlock(args)}
            </section>
        </main>
    \`
}`,...t.parameters?.docs?.source}}};export{t as BlockquoteWithText,a as __namedExportsOrder,c as default};
