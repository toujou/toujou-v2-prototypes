import{u as t,j as e}from"./index-Q7bqQqrB.js";import{M as a}from"./blocks-DdO59GqM.js";import{H as s}from"./hero-media.stories-CTKlsmx0.js";import"./iframe-N6yAUVnu.js";import"./preload-helper-PPVm8Dsz.js";function o(i){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",ul:"ul",...t(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(a,{of:s,name:"Docs"}),`
`,e.jsx(n.h1,{id:"hero-media",children:"<hero-media>"}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.code,{children:"hero-media"})," element renders media with a headline in a 3 / 1 format."]}),`
`,e.jsx(n.p,{children:"If the element is linked, the whole element is clickable"}),`
`,e.jsx(n.p,{children:"Example:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<a href="#" class="hero-media" headline-alignment="center">
    <img src="https://picsum.photos/1200/1200" alt="beautiful image" class="hero-media__media">
    <h3 class="hero-media__title font--alpha">Hero Media</h3>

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
</a>
`})}),`
`,e.jsx(n.h2,{id:"attributes",children:"Attributes"}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.code,{children:"hero-media"})," element has some attributes that allow us to configure how it is rendered"]}),`
`,e.jsx(n.h3,{id:"headline-alignment",children:"headline-alignment"}),`
`,e.jsx(n.p,{children:"This attribute allows us to define how to align the headline inside the element"}),`
`,e.jsx(n.p,{children:"Valid values are:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"center"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"right"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"left"})}),`
`]})]})}function m(i={}){const{wrapper:n}={...t(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(o,{...i})}):o(i)}export{m as default};
