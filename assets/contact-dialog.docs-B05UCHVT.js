import{u as e,j as n}from"./index-Q7bqQqrB.js";import{M as a}from"./blocks-DdO59GqM.js";import{C as s}from"./contact-dialog.stories-DI--4J8K.js";import"./iframe-N6yAUVnu.js";import"./preload-helper-PPVm8Dsz.js";function c(t){const o={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...e(),...t.components};return n.jsxs(n.Fragment,{children:[n.jsx(a,{of:s,name:"Docs"}),`
`,n.jsx(o.h1,{id:"contact-box",children:"contact box"}),`
`,n.jsx(o.p,{children:'The contact box is and element that displays the contact information and is shown automatically on most pages (pages with "default" rendering style).'}),`
`,n.jsx(o.p,{children:"It can be open for instance by clicking the contact button on the topbar."}),`
`,n.jsx(o.p,{children:"It can be closed by either clicking the close button or the contact-box backdrop."}),`
`,n.jsx(o.h2,{id:"markup-example",children:"Markup example"}),`
`,n.jsx(o.pre,{children:n.jsx(o.code,{className:"language-html",children:`<toujou-contact-box class="contact-box">
    <div class="contact-box__card">
        <button class="contact-box__close" aria-label="Close contact box">
            <toujou-icon class="icon" icon-size="ms" icon-name="close" icon-color="font"></toujou-icon>
        </button>

        <div class="contact-box__content" slot="content">
            <h3 class="contact-box__headline">Kontakt</h3>
            <div class="contact-box__items">
                <div class="contact-box__item">
                    <toujou-icon class="icon" icon-size="ms" icon-color="font" icon-name="telephone"></toujou-icon>
                    <a class="contact-box__link" href="#">0911 23980870</a>
                </div>
                <div class="contact-box__item">
                    <toujou-icon class="icon" icon-size="ms" icon-color="font" icon-name="email"></toujou-icon>
                    <a class="contact-box__link" href="#">info@dfau.de</a>
                </div>
                <div class="contact-box__item">
                    <toujou-icon class="icon" icon-size="ms" icon-color="font" icon-name="calendar-day"></toujou-icon>
                    <span class="contact-box__link">Mo. - Fr.: 9:00 - 18:00h</span>
                </div>
            </div>
        </div>
    </div>
</toujou-contact-box>
`})}),`
`,n.jsx(o.h2,{id:"the-contact-state-input",children:"The contact state input"}),`
`,n.jsx(o.p,{children:"For the contact box to work, the page also needs to have the corresponding contact state attribute"}),`
`,n.jsx(o.pre,{children:n.jsx(o.code,{className:"language-html",children:`<input type="checkbox" name="contact-state" id="contact-state" class="state-input" aria-hidden="true" autocomplete="off">
`})}),`
`,n.jsxs(o.p,{children:["| ⚠️ The ",n.jsx(o.code,{children:"for"})," attribute on the ",n.jsx(o.code,{children:".contact-box__close"})," must match the ",n.jsx(o.code,{children:"id"}),` on the input |
|:-------------------------------------------------------------------------------------|`]}),`
`,n.jsx(o.h2,{id:"focus-trap",children:"Focus trap"}),`
`,n.jsx(o.p,{children:"We trap the focus inside the contact box, which means the users cannot focus on any background elements, they can only focus and cycle focus on the contact box focusable elements (close buttons and links)"}),`
`,n.jsx(o.h2,{id:"body-scroll",children:"Body scroll"}),`
`,n.jsxs(o.p,{children:["When the contact box open we add the ",n.jsx(o.code,{children:"contact-box-is-open"})," attribute to the body tag, which prevents the body from scrolling"]})]})}function u(t={}){const{wrapper:o}={...e(),...t.components};return o?n.jsx(o,{...t,children:n.jsx(c,{...t})}):c(t)}export{u as default};
