import{u as s,j as o}from"./index-Q7bqQqrB.js";import{M as l}from"./blocks-DdO59GqM.js";import{F as r}from"./footer.stories-_WwbZr13.js";import"./iframe-N6yAUVnu.js";import"./preload-helper-PPVm8Dsz.js";function t(n){const e={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",ul:"ul",...s(),...n.components};return o.jsxs(o.Fragment,{children:[o.jsx(l,{of:r,name:"Docs"}),`
`,o.jsx(e.h1,{id:"footer",children:"footer"}),`
`,o.jsx(e.p,{children:"The default footer element render 4 columns:"}),`
`,o.jsxs(e.ul,{children:[`
`,o.jsx(e.li,{children:"logo"}),`
`,o.jsx(e.li,{children:"Service navigation"}),`
`,o.jsx(e.li,{children:"Footer navigation"}),`
`,o.jsx(e.li,{children:"Contact"}),`
`]}),`
`,o.jsx(e.h2,{id:"markup-example",children:"Markup example"}),`
`,o.jsx(e.pre,{children:o.jsx(e.code,{className:"language-html",children:`<footer class="footer">
    <footer-content class="footer-content">
        <footer-column class="footer-column" column-name="logo">
            <img class="footer__logo" src="https://placehold.co/240x80/cccccc/969696?text=Logo" alt="quote image" />
        </footer-column>
        <footer-column class="footer-column" column-name="service-nav">
            <ul class="footer__list">
                <li class="footer__list-item">
                    <a href="#" class="footer__list-link">Lösungen</a>
                </li>
                <li class="footer__list-item">
                    <a href="#" class="footer__list-link">Preise</a>
                </li>
                </li>
            </ul>
        </footer-column>
        <footer-column class="footer-column" column-name="footer-nav">
            <ul class="footer__list">
                <li class="footer__list-item">
                    <a href="#" class="footer__list-link">Blog | Jobs</a>
                </li>
                <li class="footer__list-item">
                    <a href="#" class="footer__list-link">Events</a>
                </li>
                </li>
            </ul>
        </footer-column>
        <footer-column class="footer-column" column-name="address">
            <address class="footer__address">
                <p class="footer__address-title">Ein Service der:</p>
                <p class="footer__address-text footer__address-text--name">DFAU GmbH</p>
                <p class="footer__address-text footer__address-text--street">Gustav-Weißkopf-Straße 5</p>
            </address>
            <div class="footer__socials">
                <a href="#" class="footer__socials-link" aria-label="Our Facebook account">
                    <toujou-icon class="icon" icon-name="sm-facebook" icon-size="l"></toujou-icon>
                </a>
                <a href="#" class="footer__socials-link" aria-label="Our Twitter account">
                    <toujou-icon class="icon" icon-name="sm-twitter" icon-size="l"></toujou-icon>
                </a>
            </div>
        </footer-column>
    </footer-content>
</footer>
`})}),`
`,o.jsx(e.p,{children:'It is possible to create a custom footer by adding a "Footer" Page to the "Storage Folder" Folder in the BE'})]})}function u(n={}){const{wrapper:e}={...s(),...n.components};return e?o.jsx(e,{...n,children:o.jsx(t,{...n})}):t(n)}export{u as default};
