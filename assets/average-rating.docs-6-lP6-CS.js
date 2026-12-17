import{u as r,j as e}from"./index-C-o2a2qR.js";import{M as s}from"./blocks-CMJ9ceIb.js";import{A as i}from"./average-rating.stories-BAZSO5ZJ.js";import"./iframe-CuMWFR1K.js";import"./preload-helper-PPVm8Dsz.js";function n(t){const a={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...r(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(s,{of:i,name:"Docs"}),`
`,e.jsx(a.h1,{id:"rating-stars",children:"Rating-stars"}),`
`,e.jsx(a.p,{children:"The average-rating element shows the average value of the selected reviews"}),`
`,e.jsx(a.p,{children:"| ⚠️ Note: the templates and partials are mostly inherited from the Reviews Extension"}),`
`,e.jsx(a.h2,{id:"markup-example",children:"Markup Example"}),`
`,e.jsx(a.pre,{children:e.jsx(a.code,{className:"language-html",children:`<div class="average-rating">
    <h3 class="average-rating__title">This is the average rating header</h3>
    <p class="average-rating__text">This is the average rating content element custom text</p>
    <div class="average-rating__rating">
        <p class="average-rating__rating-text">3.7</p>

        <toujou-rating-stars
            class="rating-stars average-rating__rating-stars"
            rating-total="5"
            rating-value="3.7">
        </toujou-rating-stars>

        <p class="average-rating__count">
            <a href="#" title="Nice rating link" target="_blank" class="average-rating__link">
                3 Bewertungen
            </a>
        </p>
    </div>
</div>
`})})]})}function m(t={}){const{wrapper:a}={...r(),...t.components};return a?e.jsx(a,{...t,children:e.jsx(n,{...t})}):n(t)}export{m as default};
