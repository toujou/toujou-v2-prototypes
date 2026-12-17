import{u as s,j as e}from"./index-CRPybKER.js";import{M as a}from"./blocks-DcwY6Dte.js";import{I as o}from"./image-card-with-text.stories-FU5Yn8gZ.js";import"./iframe-B85Ak9Zo.js";import"./preload-helper-PPVm8Dsz.js";function n(t){const i={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...s(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(a,{of:o,name:"Docs"}),`
`,e.jsx(i.h1,{id:"image-card-with-text",children:"Image card with text"}),`
`,e.jsxs(i.p,{children:["The ",e.jsx(i.code,{children:"image card with text"}),' (either right or left) can be added on the "Combined elements" tab']}),`
`,e.jsxs(i.p,{children:["This element is a combination of text elements and a ",e.jsx(i.code,{children:"<toujou-image-card-grid>"})]}),`
`,e.jsxs(i.p,{children:["For more information please check the documentation for the ",e.jsx(i.code,{children:"toujou-grid"}),", ",e.jsx(i.code,{children:"toujou-image-card-grid"})," and ",e.jsx(i.code,{children:".image-card"})," elements"]}),`
`,e.jsx(i.h2,{id:"markup-example",children:"Markup example"}),`
`,e.jsx(i.pre,{children:e.jsx(i.code,{className:"language-html",children:`<toujou-grid class="grid" number-of-columns="2" grid-type="default" column-layout="default">
     <toujou-grid-column class="grid-column">
        <h1>Please insert your Heading here!</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis blandit turpis cursus in hac habitasse. Integer quis auctor elit sed vulputate mi sit amet mauris. Dictum at tempor commodo ullamcorper. At auctor urna nunc id cursus metus. Non blandit massa enim nec dui nunc mattis enim ut. Placerat vestibulum lectus mauris ultrices eros in cursus. Id porta nibh venenatis cras sed. Est velit egestas dui id ornare arcu odio ut. Praesent semper feugiat nibh sed pulvinar proin gravida. Nec dui nunc mattis enim ut tellus elementum sagittis. Urna duis convallis convallis tellus. Elit scelerisque mauris pellentesque pulvinar pellentesque habitant. Adipiscing enim eu turpis egestas pretium. At elementum eu facilisis sed odio morbi quis commodo odio. Diam quis enim lobortis scelerisque fermentum dui faucibus. Dictum fusce ut placerat orci nulla pellentesque dignissim enim sit. Sed faucibus turpis in eu mi bibendum neque egestas. Elementum eu facilisis sed odio morbi quis. Quisque id diam vel quam elementum pulvinar etiam non quam.</p>
    </toujou-grid-column>
    <toujou-grid-column class="grid-column">
        <toujou-content-card-grid class="content-card-grid" fullwidth="">
            <a href="/" class="image-card" image-format="16-9" card-variant="secondary">
                <figure class="image-card__figure">
                    <img class="image-card__image" src="https://picsum.photos/640/640">
                </figure>
                <h3 class="image-card__title">
                    <toujou-icon class="icon" icon-name="arrow-right"></toujou-icon>
                    Title one secondary
                </h3>
            </a>
        </toujou-content-card-grid>
    </toujou-grid-column>
</toujou-grid>
`})}),`
`,e.jsxs(i.p,{children:["| ⚠ notice the ",e.jsx(i.code,{children:"fullwidth"})," attribute both on the ",e.jsx(i.code,{children:"toujou-image-card-grid"})," and ",e.jsx(i.code,{children:".image-card"}),` elements |
|-----------------------------------------------------------------------------------------------|`]})]})}function l(t={}){const{wrapper:i}={...s(),...t.components};return i?e.jsx(i,{...t,children:e.jsx(n,{...t})}):n(t)}export{l as default};
