import{u as a,j as e}from"./index-Q7bqQqrB.js";import{M as o}from"./blocks-DdO59GqM.js";import{A as l}from"./a11y-info.stories-CQJHLBOZ.js";import"./iframe-N6yAUVnu.js";import"./preload-helper-PPVm8Dsz.js";function s(i){const n={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",ul:"ul",...a(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:l,name:"Docs"}),`
`,e.jsx(n.h1,{id:"a11y-info",children:"A11y-info"}),`
`,e.jsx(n.p,{children:`The a11y-info component is a non-intrusive accessibility help panel intended for keyboard and assistive technology users.
It behaves similarly to a skip link: it remains hidden visually and from mouse users but becomes visible when focused via keyboard navigation (typically by pressing Tab after the skip link).`}),`
`,e.jsx(n.p,{children:"This panel provides:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"A list of common keyboard shortcuts"}),`
`,e.jsx(n.li,{children:"Tips for navigating the page via keyboard"}),`
`]}),`
`,e.jsx(n.p,{children:"It is typically placed immediately after skip links, making it easily discoverable by keyboard users."}),`
`,e.jsx(n.h2,{id:"markup-example",children:"Markup example"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`<section class="a11y-info" tabindex="0" aria-labelledby="a11y-info-headline">
    <h2 id="a11y-info-headline" class="a11y-info__headline">Accessibility Information</h2>
    <p class="a11y-info__description">You can use the following keyboard shortcuts to navigate more quickly:</p>
    <ul class="a11y-info__list">
        <li class="a11y-info__item">
            <kbd class="keyboard-key">Alt</kbd> + <kbd class="keyboard-key">Home</kbd>: Go to your homepage
        </li>
        <li class="a11y-info__item">
            <kbd class="keyboard-key">Alt</kbd> + <kbd class="keyboard-key">Arrow Left</kbd>: Go back to the previous page
        </li>
        <li class="a11y-info__item">
            <kbd class="keyboard-key">Alt</kbd> + <kbd class="keyboard-key">Arrow Right</kbd>: Go forward to the next page
        </li>
    </ul>
</section>
`})})]})}function k(i={}){const{wrapper:n}={...a(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(s,{...i})}):s(i)}export{k as default};
