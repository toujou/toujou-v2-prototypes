const t={title:"COMPONENTS/Blog Plugin/Header",parameters:{layout:"fullwidth"}},a=()=>`
        <header class="header blog-header" image-height="default">
            <img class="header__image" src="https://picsum.photos/2000" alt="quote image">

            <div class="blog-header__content">
                <h1 class="blog-header__content-title">This is the blog title</h1>
            </div>
        </header>
    `,e=a.bind({}),s=["Header"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
    return \`
        <header class="header blog-header" image-height="default">
            <img class="header__image" src="https://picsum.photos/2000" alt="quote image">

            <div class="blog-header__content">
                <h1 class="blog-header__content-title">This is the blog title</h1>
            </div>
        </header>
    \`;
}`,...e.parameters?.docs?.source}}};export{e as Header,s as __namedExportsOrder,t as default};
