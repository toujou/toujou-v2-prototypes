const e={title:"COMPONENTS/Search"},n=()=>`
        <main>
            <form class="form" action="#" role="search">
              <toujou-search class="search">
                <label for="search-input" class="search__label" is-visually-hidden>Search</label>
                <input
                    id="search-input"
                    name="search-input"
                    class="input input--search"
                    type="search"
                    placeholder="Search..."
                    aria-label="Search"
                >
                <button
                    is="toujou-button"
                    class="button button--search"
                    button-variant="primary"
                    button-type="default"
                    button-size="normal"
                    aria-label="Search"
                    >
                    <span class="search__button-text">Search</span>
                    <toujou-icon class="icon" icon-name="search" icon-size="l" icon-color="white"></toujou-icon>
                </button>
              </toujou-search>
            </form>
        </main>
    `,a=n.bind({}),t=["Search"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
    return \`
        <main>
            <form class="form" action="#" role="search">
              <toujou-search class="search">
                <label for="search-input" class="search__label" is-visually-hidden>Search</label>
                <input
                    id="search-input"
                    name="search-input"
                    class="input input--search"
                    type="search"
                    placeholder="Search..."
                    aria-label="Search"
                >
                <button
                    is="toujou-button"
                    class="button button--search"
                    button-variant="primary"
                    button-type="default"
                    button-size="normal"
                    aria-label="Search"
                    >
                    <span class="search__button-text">Search</span>
                    <toujou-icon class="icon" icon-name="search" icon-size="l" icon-color="white"></toujou-icon>
                </button>
              </toujou-search>
            </form>
        </main>
    \`;
}`,...a.parameters?.docs?.source}}};const r=Object.freeze(Object.defineProperty({__proto__:null,Search:a,__namedExportsOrder:t,default:e},Symbol.toStringTag,{value:"Module"}));export{r as S};
