import{u as s,j as e}from"./index-C-o2a2qR.js";import{M as l}from"./blocks-CMJ9ceIb.js";import{E as r}from"./event-table.stories-DwEEnxOe.js";import"./iframe-CuMWFR1K.js";import"./preload-helper-PPVm8Dsz.js";function t(a){const n={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...s(),...a.components};return e.jsxs(e.Fragment,{children:[e.jsx(l,{of:r,name:"Docs"}),`
`,e.jsx(n.h1,{id:"event-table",children:"Event table"}),`
`,e.jsx(n.p,{children:"The event table element renders a simple list of events showing a list item with just the most relevant information for each event."}),`
`,e.jsx(n.p,{children:"Event are shown just once and are not grouped in any way."}),`
`,e.jsx(n.h2,{id:"markup-example",children:"Markup example"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<ol class="item-collection">
    <li class="item-collection__item">
        <a href="#" class="event-table-card">
            <div class="calendar-pages event-table-card__calendar-pages" aria-label="calendar page with date / time information">
                <time class="calendar-page" datetime="2025-11-14">
                    <div class="calendar-page__date">
                        <p class="calendar-page__month">Nov</p>
                        <p class="calendar-page__day">14</p>
                    </div>
                </time>
            </div>
            <div class="event-table-card__content">
                <h3 class="event-table-card__title">The artist formerly known as Prince</h3>
            </div>

            <toujou-chip class="chip event-table-card__chip" chip-size="extra-small" chip-bg-color="error">Abgesagt</toujou-chip>
        </a>
    </li>
</ol>
`})})]})}function m(a={}){const{wrapper:n}={...s(),...a.components};return n?e.jsx(n,{...a,children:e.jsx(t,{...a})}):t(a)}export{m as default};
