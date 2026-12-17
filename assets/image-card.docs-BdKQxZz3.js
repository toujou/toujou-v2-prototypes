import{u as a,j as e}from"./index-Q7bqQqrB.js";import{M as s}from"./blocks-DdO59GqM.js";import{I as c}from"./image-card.stories-DlhDLKYU.js";import"./iframe-N6yAUVnu.js";import"./preload-helper-PPVm8Dsz.js";function n(r){const i={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",ul:"ul",...a(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(s,{of:c,name:"Docs"}),`
`,e.jsx(i.h1,{id:"toujou-image-card",children:"<toujou-image-card>"}),`
`,e.jsxs(i.p,{children:["The ",e.jsx(i.code,{children:"<toujou-image-card>"})," is a simple element that renders an image card on the page (image, with a title, either as link or as a simple card)"]}),`
`,e.jsxs(i.p,{children:["| ⚠️ The ",e.jsx(i.code,{children:"<toujou-image-card>"})," element must be rendered inside a ",e.jsx(i.code,{children:"<toujou-image-card-grid>"}),` element |
|---------------------------------------------------------------------------------------------------|`]}),`
`,e.jsxs(i.p,{children:["If there is a link available, the whole card will be linked. If no link is available, instead of an ",e.jsx(i.code,{children:"<a>"})," it will be rendered as a ",e.jsx(i.code,{children:"<toujou-image-card>"})," element."]}),`
`,e.jsxs(i.p,{children:["| ℹ️ The ",e.jsx(i.code,{children:"toujou-image-card"})," are also used on the ",e.jsx(i.a,{href:"/story/components-product-grid--product-grid",children:"Product Grid"}),` |
|---------------------------------------------------------------------------------------------------|`]}),`
`,e.jsx(i.p,{children:"Markup Example:"}),`
`,e.jsx(i.pre,{children:e.jsx(i.code,{className:"language-html",children:`<toujou-image-card-grid class="image-card-grid">
    <a class="image-card" href="#" image-format="square" card-variant="secondary">
        <figure class="image-card__figure">
            <img src="https://picsum.photos/400/400" alt="beautiful image" class="image-card__image" />
        </figure>
        <h3 class="image-card__title">
            <toujou-icon class="icon" icon-name="arrow-right"></toujou-icon>
            Beautiful title
        </h3>
    </a>
</toujou-image-card-grid>
`})}),`
`,e.jsx(i.h2,{id:"attributes",children:"Attributes"}),`
`,e.jsxs(i.p,{children:["There are a couple of attributes that allow us to customize the ",e.jsx(i.code,{children:"<toujou-image-card>"})," element"]}),`
`,e.jsxs(i.h3,{id:"card-variant-required",children:["card variant ",e.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,e.jsxs(i.p,{children:["By setting the ",e.jsx(i.code,{children:"card-variant"})," attribute we can choose between the default, primary, secondary or inverted element designs (can be set on the BE by the users)."]}),`
`,e.jsx(i.p,{children:"Valid values are:"}),`
`,e.jsxs(i.ul,{children:[`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"default"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"primary"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"secondary"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"inverted"})}),`
`]}),`
`,e.jsxs(i.h3,{id:"image-format-required",children:["image format ",e.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,e.jsxs(i.p,{children:["By setting the ",e.jsx(i.code,{children:"image-format"}),' attribute we can choose between the "cinema" and "square" formats for the image cards image (depending on the BE element used)']}),`
`,e.jsx(i.p,{children:"Valid values are:"}),`
`,e.jsxs(i.ul,{children:[`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"16-9"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"square"})}),`
`]})]})}function u(r={}){const{wrapper:i}={...a(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(n,{...r})}):n(r)}export{u as default};
