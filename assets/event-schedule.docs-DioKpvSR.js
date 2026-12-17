import{u as c,j as e}from"./index-Q7bqQqrB.js";import{M as t}from"./blocks-DdO59GqM.js";import{E as o}from"./event-schedule.stories-DhbwejJY.js";import"./iframe-N6yAUVnu.js";import"./preload-helper-PPVm8Dsz.js";function s(a){const n={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...c(),...a.components};return e.jsxs(e.Fragment,{children:[e.jsx(t,{of:o,name:"Docs"}),`
`,e.jsx(n.h1,{id:"event-schedule",children:"Event schedule"}),`
`,e.jsx(n.p,{children:"The event schedule element renders event-schedule-card element inside a card-collection."}),`
`,e.jsx(n.p,{children:"These cards show only the most important event information."}),`
`,e.jsx(n.h2,{id:"markup-example",children:"Markup example"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<div class="event-schedule-card">
    <div class="event-schedule-card__top">
        <div class="calendar-pages" aria-label="calendar page with date / time information">
            <time class="calendar-page" datetime="2025-11-14">
                <div class="calendar-page__date">
                    <p class="calendar-page__month">Nov</p>
                    <p class="calendar-page__day">14</p>
                    <p class="calendar-page__year">2025</p>
                </div>
            </time>
        </div>
        <toujou-chip class="chip" chip-size="small" chip-bg-color="error">Event abgesagt</toujou-chip>
    </div>
    <div class="event-schedule-card__content">
        <h3 class="event-schedule-card__title">The artist formerly known as Prince</h3>
        <p class="event-schedule-card__info">
            <toujou-icon class="icon" icon-name="info" icon-color="primary" icon-size="ms"></toujou-icon>
            <span class="event-schedule-card__info-text">Meistersingerhalle - Nürnberg</span>
        </p>
    </div>
    <a href="#" class="event-schedule-card__button">
        <toujou-icon class="icon" icon-name="arrow-right" icon-size="ms"></toujou-icon>
        Mehr Informationen
    </a>
</div>
`})})]})}function p(a={}){const{wrapper:n}={...c(),...a.components};return n?e.jsx(n,{...a,children:e.jsx(s,{...a})}):s(a)}export{p as default};
