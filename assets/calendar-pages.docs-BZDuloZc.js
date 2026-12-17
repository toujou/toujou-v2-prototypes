import{u as l,j as e}from"./index-CRPybKER.js";import{M as d}from"./blocks-DcwY6Dte.js";import{C as t}from"./calendar-pages.stories-HtwPQDJO.js";import"./iframe-B85Ak9Zo.js";import"./preload-helper-PPVm8Dsz.js";function s(n){const a={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...l(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(d,{of:t,name:"Docs"}),`
`,e.jsx(a.h1,{id:"calendar-pages",children:"Calendar-pages"}),`
`,e.jsx(a.p,{children:'Show 1 or 2 date / time elements in a "calendar page" optic.'}),`
`,e.jsx(a.p,{children:"It is used on several elements, like the event-schedule, event-table, toujou-card--event, and also on the event pages."}),`
`,e.jsx(a.p,{children:'There is also a "inline" view that allows us to place the element inside other elements, without any borders or paddings'}),`
`,e.jsx(a.h2,{id:"markup-example-for-a-single-day-calendar-pages",children:"Markup example for a single day calendar-pages"}),`
`,e.jsx(a.pre,{children:e.jsx(a.code,{className:"language-html",children:`<div class="calendar-pages" aria-label="calendar page with date / time information">
    <time class="calendar-page" datetime="2025-11-14" single-day>
        <div class="calendar-page__date">
            <p class="calendar-page__month">Nov</p>
            <p class="calendar-page__day">14</p>
            <p class="calendar-page__year">2025</p>
        </div>
    </time>
</div>
`})}),`
`,e.jsx(a.h2,{id:"markup-example-for-a-multi-day-calendar-pages",children:"Markup example for a multi-day calendar-pages"}),`
`,e.jsx(a.pre,{children:e.jsx(a.code,{className:"language-html",children:`<div class="calendar-pages" aria-label="calendar page with date / time information">
    <time class="calendar-page" datetime="2025-11-14">
        <div class="calendar-page__date">
            <p class="calendar-page__month">Nov</p>
            <p class="calendar-page__day">14</p>
            <p class="calendar-page__year">2025</p>
        </div>
        <div class="calendar-page__times">
            <p class="calendar-page__time calendar-page__time--start">12:30</p>
        </div>
    </time>
    <span class="calendar-pages__until" aria-hidden="true">
        <toujou-icon class="icon" icon-size="l" icon-name="chevron-right" icon-color="background"></toujou-icon>
    </span>
    <time class="calendar-page" datetime="2025-11-16">
        <div class="calendar-page__date">
            <p class="calendar-page__month">Nov</p>
            <p class="calendar-page__day">16</p>
            <p class="calendar-page__year">2025</p>
        </div>
        <div class="calendar-page__times">
            <p class="calendar-page__time calendar-page__time--start">12:30</p>
        </div>
    </time>
</div>
`})}),`
`,e.jsx(a.h2,{id:"date-formats",children:"Date formats"}),`
`,e.jsxs(a.p,{children:["The ",e.jsx(a.a,{href:"https://developer.mozilla.org/en-US/docs/Web/HTML/Element/time",rel:"nofollow",children:"<time> element"})," doesn't accept multiple dates, so we use two ",e.jsx(a.code,{children:"<time>"})," elements, one for the start and one for the end date."]}),`
`,e.jsxs(a.p,{children:["We can find ",e.jsx(a.a,{href:"https://developer.mozilla.org/en-US/docs/Web/HTML/Element/time#valid_datetime_values",rel:"nofollow",children:"here"})," examples of valid time formates, including single year, year and month, data, date and time or event duration."]}),`
`,e.jsx(a.h2,{id:"attributes",children:"Attributes"}),`
`,e.jsx(a.h3,{id:"inline",children:e.jsx(a.code,{children:"inline"})}),`
`,e.jsxs(a.p,{children:["The ",e.jsx(a.code,{children:"inline"})," attribute removes the element's background color and paddings, so it can be used inside other elements as needed"]}),`
`,e.jsx(a.pre,{children:e.jsx(a.code,{className:"language-html",children:`<div class="calendar-pages" aria-label="calendar page with date / time information" inline>
    ...
</div>
`})}),`
`,e.jsx(a.h3,{id:"single-day",children:e.jsx(a.code,{children:"single-day"})}),`
`,e.jsxs(a.p,{children:["The ",e.jsx(a.code,{children:"single-day"})," attribute is used to show the time next to the date, instead of under it like on the default layout."]}),`
`,e.jsxs(a.p,{children:["⚠️ added to the ",e.jsx(a.code,{children:".calendar-page"}),", not the ",e.jsx(a.code,{children:".calendar-pages"})," element"]}),`
`,e.jsx(a.pre,{children:e.jsx(a.code,{className:"language-html",children:`<div class="calendar-pages" aria-label="calendar page with date / time information">
    <time class="calendar-page" datetime="2025-11-14" single-day>
        ...
    </time>
</div>
`})})]})}function m(n={}){const{wrapper:a}={...l(),...n.components};return a?e.jsx(a,{...n,children:e.jsx(s,{...n})}):s(n)}export{m as default};
