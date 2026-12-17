import{u as n,j as e}from"./index-Q7bqQqrB.js";import{M as l}from"./blocks-DdO59GqM.js";import{G as h}from"./gallery.stories-Bn9W-ab1.js";import"./iframe-N6yAUVnu.js";import"./preload-helper-PPVm8Dsz.js";import"./photoswipe-lightbox-creator-BKHHoylo.js";function s(i){const t={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",ul:"ul",...n(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(l,{of:h,name:"Docs"}),`
`,e.jsx(t.h1,{id:"gallery",children:"Gallery"}),`
`,e.jsx(t.p,{children:"This element displays a gallery and a lightbox on the page"}),`
`,e.jsxs(t.p,{children:["We use the ",e.jsx(t.a,{href:"https://photoswipe.com/",rel:"nofollow",children:"PhotoSwipe"})]}),`
`,e.jsx(t.h2,{id:"markup-example",children:"Markup Example"}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-html",children:`<toujou-gallery id="test-gallery" class="gallery" lightbox-parent-id="123">
    <a href="https://cdn.photoswipe.com/photoswipe-demo-images/photos/1/img-2500.jpg"
        data-pswp-width="1669"
        data-pswp-height="2500"
        target="_blank"
        class="gallery__item"
        title="This is a beautiful caption"
        lightbox-item-id="1"
    >
        <img class="gallery__image" src="https://picsum.photos/600" alt=""/>
    </a>
    <a href="https://cdn.photoswipe.com/photoswipe-demo-images/photos/2/img-2500.jpg"
        data-pswp-width="1669"
        data-pswp-height="2500"
        target="_blank"
        class="gallery__item"
        lightbox-item-id="2"
    >
        <img class="gallery__image" src="https://picsum.photos/601" alt="" />
    </a>
</toujou-gallery>
`})}),`
`,e.jsx(t.h2,{id:"attributes",children:"Attributes"}),`
`,e.jsxs(t.h3,{id:"id-required",children:["id ",e.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,e.jsxs(t.p,{children:["The ",e.jsx(t.code,{children:"toujou-gallery"})," element must have a unique ",e.jsx(t.code,{children:"id"})," attribute"]}),`
`,e.jsx(t.h3,{id:"photoswipe-attributes",children:"photoswipe attributes"}),`
`,e.jsxs(t.p,{children:["The Gallery element must have ",e.jsx(t.code,{children:'lightbox-parent-id="..."'})," attribute"]}),`
`,e.jsxs(t.p,{children:["The gallery items (the ",e.jsx(t.code,{children:"a"})," elements inside the ",e.jsx(t.code,{children:"toujou-gallery"}),") must have:"]}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsx(t.li,{children:e.jsx(t.code,{children:'class="gallery__item"'})}),`
`,e.jsx(t.li,{children:e.jsx(t.code,{children:'target="_blank"'})}),`
`,e.jsxs(t.li,{children:[e.jsx(t.code,{children:'data-pswp-width="..."'})," (width of the target image)"]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.code,{children:'data-pswp-height="..."'})," (height of the target image)"]}),`
`,e.jsx(t.li,{children:e.jsx(t.code,{children:'lightbox-item-id="..."'})}),`
`]}),`
`,e.jsx(t.p,{children:"They may also have:"}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.code,{children:'title="..."'})," (this is the caption that will be shown on the lightbox)"]}),`
`]})]})}function m(i={}){const{wrapper:t}={...n(),...i.components};return t?e.jsx(t,{...i,children:e.jsx(s,{...i})}):s(i)}export{m as default};
