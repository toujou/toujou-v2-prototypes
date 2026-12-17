import{u as a,j as e}from"./index-B5crmynl.js";import{M as s}from"./blocks-CnGEvhbV.js";import{R as o}from"./review-list.stories-CTo51rmF.js";import"./iframe-CTcX3tQz.js";import"./preload-helper-PPVm8Dsz.js";function i(t){const n={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...a(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(s,{of:o,name:"Docs"}),`
`,e.jsx(n.h1,{id:"review-list",children:"review-list"}),`
`,e.jsx(n.p,{children:'The review-list element renders a list of "review" cards'}),`
`,e.jsx(n.h2,{id:"markup-example",children:"Markup example"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<div class="reviews">
    <article class="review">
        <header class="review__header">
            <h3 class="review__title">Nice holiday</h3>
            <div class="review__infos">
                <p class="review__info review__info--name">
                    <span class="review__info-label">Name:</span>
                    Max Mustermann
                </p>
                <time datetime="03-02-2023" class="review__info review__info--date">
                    <span class="review__info-label">Datum:</span>
                    03.02.2023
                </time>
                <p class="review__info review__info--link">
                    <span class="review__info-label">Seite:</span>
                    <a href="#" class="review__info-link">Trip B</a>
                </p>
                <span class="review__rating">
                    <toujou-rating-stars class="rating-stars" rating-entity="★" rating-total="5" rating-value="4.4" rating-entity-size="m" style="--rating-stars-percentage:12%;">
                    </toujou-rating-stars>
                </span>
            </div>
        </header>
        <div class="review__content">
            <figure class="review__figure">
                <img src="https://picsum.photos/640" alt="nice photo" class="review__image">
            </figure>
            <toujou-clamped-content>
                <div class="review__review" slot="clamped-content">
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                </div>
                <button class="button" slot="show-button" button-variant="primary" button-size="tiny" button-type="border">Show content</button>
                <button class="button" slot="hide-button" button-variant="primary" button-size="tiny" button-type="border">Hide content</button>
            </toujou-clamped-content>
        </div>
        <footer class="review__footer">
            <h4 class="review__footer-title">Comment</h4>
            <p class="review__comment">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
        </footer>
    </article>
</div>
`})}),`
`,e.jsx(n.p,{children:`The card's "content" section will be clamped to 3 lines if it has enough content. In this case, there will be a "content toggle" button visible, which will expand / clamp the content.`}),`
`,e.jsx(n.p,{children:"Each review card can also show a comment from the website owner."})]})}function d(t={}){const{wrapper:n}={...a(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(i,{...t})}):i(t)}export{d as default};
