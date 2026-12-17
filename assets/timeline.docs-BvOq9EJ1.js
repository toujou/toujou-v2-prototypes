import{u as l,j as e}from"./index-C-o2a2qR.js";import{M as o}from"./blocks-CMJ9ceIb.js";import{T as s}from"./timeline.stories-D9LwvpMl.js";import"./iframe-CuMWFR1K.js";import"./preload-helper-PPVm8Dsz.js";function t(n){const i={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...l(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:s,name:"Docs"}),`
`,e.jsx(i.h1,{id:"timeline",children:"Timeline"}),`
`,e.jsx(i.p,{children:'Display a timeline element on the page by using the "Widgets/timeline" content element on toujou.'}),`
`,e.jsx(i.p,{children:"It has two main layouts: vertical and horizontal, which can be set on the content element itself in the BE."}),`
`,e.jsx(i.p,{children:'It may also display a "legend", which works kind of like a inpage navigation for the timeline. Also set on the BE'}),`
`,e.jsx(i.h2,{id:"markup-example",children:"Markup example:"}),`
`,e.jsx(i.pre,{children:e.jsx(i.code,{className:"language-html",children:`<toujou-timeline
    class="timeline"
    timeline-direction="vertical"
    element-design="default"
    timeline-show-legend
    aria-label="Toujou milestones timeline"
>

    <toujou-timeline-legend class="timeline-legend">
        <ul class="timeline-legend__list">
            <li class="timeline-legend__item">
                <a href="#timeline-3321-year-2023" class="timeline-legend__link" is-active>2023</a>
            </li>

            <li class="timeline-legend__item">
                <a href="#timeline-3321-year-2024" class="timeline-legend__link">2024</a>
            </li>
        </ul>
    </toujou-timeline-legend>

    <div class="timeline__container" role="list">

        <toujou-timeline-item class="timeline-item" role="listitem">
            <h2 class="timeline-item__year" id="timeline-3321-year-2023">2023</h2>
            <timeline-card class="timeline-card">
                <figure class="timeline-card__figure">
                    <img class="timeline-card__image" src="https://images.pexels.com/photos/18276816/pexels-photo-18276816/free-photo-of-green-leaves.jpeg">
                </figure>
                <div class="timeline-card__bottom">
                    <h3 class="timeline-card__title">Title one</h3>
                    <h4 class="timeline-card__subtitle">12 november</h4>
                    <p class="timeline-card__text">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                    <a href="#" class="timeline-card__button">
                        <toujou-icon class="icon" icon-name="arrow-right" icon-size="ms"></toujou-icon>
                        Home
                    </a>
                </div>
            </timeline-card>
        </toujou-timeline-item>

        <toujou-timeline-item class="timeline-item" role="listitem">
            <div class="timeline-card">
                <div class="timeline-card__bottom">
                    <h3 class="timeline-card__title">Title without year</h3>
                    <h4 class="timeline-card__subtitle">14 Januar</h4>
                    <p class="timeline-card__text"> Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. </p>
                </div>
            </div>
        </toujou-timeline-item>
    </div>
</toujou-timeline>
`})}),`
`,e.jsx(i.h2,{id:"attributes",children:"Attributes"}),`
`,e.jsx(i.h3,{id:"timeline-direction",children:"timeline-direction"}),`
`,e.jsxs(i.p,{children:["The ",e.jsx(i.code,{children:"timeline-direction"}),` can be set either to "vertical" or "horizontal". It changes the way the element is rendered on the page.
The "vertical" direction renders the timeline items under each other, the "horizontal" direction renders them next to each other (with horizontal scroll)`]})]})}function h(n={}){const{wrapper:i}={...l(),...n.components};return i?e.jsx(i,{...n,children:e.jsx(t,{...n})}):t(n)}export{h as default};
