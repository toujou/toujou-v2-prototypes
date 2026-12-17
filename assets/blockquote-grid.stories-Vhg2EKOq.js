const c={title:"COMPONENTS/Blockquote/Toujou Blockquote Grid",argTypes:{direction:{table:{category:"Blockquote settings",defaultValue:{summary:"vertical"}},name:"Direction",description:"Set the blockquote's direction",options:["vertical","horizontal"],control:{type:"radio"},required:!0},gridCount:{table:{category:"Blockquote grid settings",defaultValue:{summary:"vertical"}},name:"Grid count",description:"Set the number of columns per row ond desktop",options:["1","2","3"],control:{type:"radio"},required:!0}}},t=o=>`
        <toujou-blockquote-grid class="blockquote-grid" blockquote-grid-count="${o.gridCount}">
            <toujou-blockquote role="figure" class="blockquote" blockquote-direction="${o.direction}" element-design="default">
                <img slot="image" class="blockquote__image" src="https://picsum.photos/200/200" alt="quote image" />
                <blockquote slot="quote" class="blockquote__blockquote">
                    <p class="blockquote__text">Before you criticize someone, you should walk a mile in their shoes. That way when you criticize them, you are a mile away from them and you have their shoes.</p>
                </blockquote>
                <figcaption slot="author" class="blockquote__author">Jack Handey</figcaption>
            </toujou-blockquote>

            <toujou-blockquote role="figure" class="blockquote" blockquote-direction="${o.direction}" element-design="default">
                <img slot="image" class="blockquote__image" src="https://picsum.photos/200/200" alt="quote image" />
                <blockquote slot="quote" class="blockquote__blockquote">
                    <p class="blockquote__text">Before you criticize someone, you should walk a mile in their shoes. That way when you criticize them, you are a mile away from them and you have their shoes.</p>
                </blockquote>
                <figcaption slot="author" class="blockquote__author">Jack Handey</figcaption>
            </toujou-blockquote>

            <toujou-blockquote role="figure" class="blockquote" blockquote-direction="${o.direction}" element-design="default">
                <img slot="image" class="blockquote__image" src="https://picsum.photos/200/200" alt="quote image" />
                <blockquote slot="quote" class="blockquote__blockquote">
                    <p class="blockquote__text">Before you criticize someone, you should walk a mile in their shoes. That way when you criticize them, you are a mile away from them and you have their shoes.</p>
                </blockquote>
                <figcaption slot="author" class="blockquote__author">Jack Handey</figcaption>
            </toujou-blockquote>

            <toujou-blockquote role="figure" class="blockquote" blockquote-direction="${o.direction}" element-design="default">
                <img slot="image" class="blockquote__image" src="https://picsum.photos/200/200" alt="quote image" />
                <blockquote slot="quote" class="blockquote__blockquote">
                    <p class="blockquote__text">Before you criticize someone, you should walk a mile in their shoes. That way when you criticize them, you are a mile away from them and you have their shoes.</p>
                </blockquote>
                <figcaption slot="author" class="blockquote__author">Jack Handey</figcaption>
            </toujou-blockquote>
        </toujou-blockquote-grid>
    `,u=o=>`
        <main>
            ${t(o)}

            <section class="chapter" background-color="primary">
                ${t(o)}
            </section>
        </main>
    `,e=u.bind({});e.args={gridCount:"1",direction:"vertical"};const i=["ToujouBlockquoteGrid"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`(args: BlockquoteGridStoryProps) => {
    return \`
        <main>
            \${blockquoteGridBlock(args)}

            <section class="chapter" background-color="primary">
                \${blockquoteGridBlock(args)}
            </section>
        </main>
    \`;
}`,...e.parameters?.docs?.source}}};const l=Object.freeze(Object.defineProperty({__proto__:null,ToujouBlockquoteGrid:e,__namedExportsOrder:i,default:c},Symbol.toStringTag,{value:"Module"}));export{l as B};
