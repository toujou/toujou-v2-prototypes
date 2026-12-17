const o={title:"TOKENS/Animation",argTypes:{}},a=()=>`
        <h1 class="tokens-demo__title">Animation tokens</h1>

        <div class="tokens-demo__animation-container">
            <div class="tokens-demo__animation-track">
                <div class="tokens-demo__animation-box animation-slow">Slow</div>
            </div>
            <div class="tokens-demo__animation-track">
                <div class="tokens-demo__animation-box animation-normal">Normal</div>
            </div>
            <div class="tokens-demo__animation-track">
                <div class="tokens-demo__animation-box animation-fast">Fast</div>
            </div>
            <div class="tokens-demo__animation-track">
                <div class="tokens-demo__animation-box animation-very-fast">Very fast</div>
            </div>
        </div>

        <br>
        <p>The transition and animation are turned off if the user as set <code>prefers-reduced-motion: reduce</code>. You can try it with the browser reduced-motion emulator</p>
    `,n=a.bind({}),i=["Animation"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
    return \`
        <h1 class="tokens-demo__title">Animation tokens</h1>

        <div class="tokens-demo__animation-container">
            <div class="tokens-demo__animation-track">
                <div class="tokens-demo__animation-box animation-slow">Slow</div>
            </div>
            <div class="tokens-demo__animation-track">
                <div class="tokens-demo__animation-box animation-normal">Normal</div>
            </div>
            <div class="tokens-demo__animation-track">
                <div class="tokens-demo__animation-box animation-fast">Fast</div>
            </div>
            <div class="tokens-demo__animation-track">
                <div class="tokens-demo__animation-box animation-very-fast">Very fast</div>
            </div>
        </div>

        <br>
        <p>The transition and animation are turned off if the user as set <code>prefers-reduced-motion: reduce</code>. You can try it with the browser reduced-motion emulator</p>
    \`;
}`,...n.parameters?.docs?.source}}};export{n as Animation,i as __namedExportsOrder,o as default};
