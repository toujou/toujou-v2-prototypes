import{u as o,j as e}from"./index-Q7bqQqrB.js";import{M as r}from"./blocks-DdO59GqM.js";import{O as l}from"./overlay.stories-BkA9nYut.js";import"./iframe-N6yAUVnu.js";import"./preload-helper-PPVm8Dsz.js";function a(t){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",ul:"ul",...o(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{of:l,name:"Docs"}),`
`,e.jsx(n.h1,{id:"overlay",children:"Overlay"}),`
`,e.jsx(n.p,{children:"The overlay element allows ud to show a message or dialog on top of the content, for instance an age verification"}),`
`,e.jsx(n.h2,{id:"example-markup",children:"Example markup"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<toujou-overlay
    id="super-overlay"
    class="overlay"
    overlay-theme="\${args.overlayTheme}"
    role="dialog"
    aria-modal="true"
    aria-label="Overlay"
>
    <section class="overlay__infos">

        <img class="overlay__logo" src="https://picsum.photos/640/320" alt="quote image" aria-label="Logo"/>

        <h1 class="font--delta overlay__title">Sind Sie 18 Jahre oder älter?</h1>

        <p class="overlay__warning">Leider haben Sie noch nicht das nötige Lebensalter erreicht.</p>

        <section class="overlay__buttons">
            <button
                id="overlayButtonYes"
                class="button overlay__button"
                button-type="normal"
                button-variant="primary"
                data-overlay-value="yes"
            >Ja, ich bin 18 Jahre oder älter</button>

            <button
                id="overlayButtonNo"
                class="button overlay__button"
                button-type="normal"
                button-variant="primary"
                data-overlay-value="no"
            >Nein, ich bin unter 18 Jahre alt</button>
        </section>

    </section>

</toujou-overlay>
`})}),`
`,e.jsx(n.h2,{id:"attributes",children:"Attributes"}),`
`,e.jsx(n.h3,{id:"theme",children:"Theme"}),`
`,e.jsxs(n.p,{children:["We can set the overlay's theme with the ",e.jsx(n.code,{children:"overlay-theme"})," attribute. Possible values are:"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"light"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"dark"})}),`
`]}),`
`,e.jsx(n.h3,{id:"state",children:"State"}),`
`,e.jsxs(n.p,{children:["The attribute ",e.jsx(n.code,{children:'state="open"'})," is added automatically to the element"]})]})}function u(t={}){const{wrapper:n}={...o(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(a,{...t})}):a(t)}export{u as default};
