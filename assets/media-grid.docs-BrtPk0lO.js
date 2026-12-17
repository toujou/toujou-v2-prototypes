import{u as t,j as e}from"./index-B5crmynl.js";import{M as s}from"./blocks-CnGEvhbV.js";import{M as a}from"./media-grid.stories-DzqRnPS6.js";import"./iframe-CTcX3tQz.js";import"./preload-helper-PPVm8Dsz.js";function o(n){const i={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...t(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(s,{of:a,name:"Docs"}),`
`,e.jsx(i.h1,{id:"media-elements",children:"Media elements;"}),`
`,e.jsxs(i.p,{children:["The media elements, both images and video, are placed inside a ",e.jsx(i.code,{children:"media-grid"})," element. It has the width of normal content."]}),`
`,e.jsxs(i.p,{children:["For each media element we use ",e.jsx(i.code,{children:"<toujou-single-media>"})," element."]}),`
`,e.jsx(i.p,{children:"Example:"}),`
`,e.jsx(i.pre,{children:e.jsx(i.code,{className:"language-html",children:`<div class="media-grid" media-grid-column-number="2">
    <toujou-single-media class="single-media">
        <img class="single-media__image" src="https://picsum.photos/1599/900" alt="Nice image">
        <toujou-media-info class="media-info">
            <button slot="open-button" class="media-info__toggle" aria-label="Toggle the image caption and / or copyright">
                <toujou-icon class="icon" icon-color="background" icon-name="info" icon-size="ms"></toujou-icon>
            </button>
            <button slot="close-button" class="media-info__toggle" aria-label="Toggle the image caption and / or copyright">
                <toujou-icon class="icon" icon-color="background" icon-name="close" icon-size="ms"></toujou-icon>
            </button>
            <figcaption slot="figcaption" class="media-info__figcaption">This is a beautiful description</figcaption>
            <small slot="copyright" class="media-info__copyright">@Nice photographer</small>
        </toujou-media-info>
    </toujou-single-media>
    <toujou-single-media class="single-media">
        <img class="single-media__image" src="https://picsum.photos/1599/900" alt="Nice image">
    </toujou-single-media>
</div>
`})}),`
`,e.jsxs(i.p,{children:["| ⚠️ We still need to add the ",e.jsx(i.code,{children:"<toujou-third-party-content>"}),` element |
|--------------------------------------------------------------------|`]}),`
`,e.jsx(i.h2,{id:"attributes",children:"Attributes"}),`
`,e.jsxs(i.p,{children:["The ",e.jsx(i.code,{children:"media-grid"})," element has some attributes that allow us to configure how it is rendered"]}),`
`,e.jsx(i.h3,{id:"media-grid-column-number",children:"media-grid-column-number"}),`
`,e.jsx(i.p,{children:"This attribute allows us to defined the number of columns we want to render. The grid will automatically adjust to the different viewports."}),`
`,e.jsxs(i.p,{children:["Valid values are ",e.jsx(i.code,{children:"1"}),", ",e.jsx(i.code,{children:"2"}),", ",e.jsx(i.code,{children:"3"}),", and ",e.jsx(i.code,{children:"4"})]})]})}function u(n={}){const{wrapper:i}={...t(),...n.components};return i?e.jsx(i,{...n,children:e.jsx(o,{...n})}):o(n)}export{u as default};
