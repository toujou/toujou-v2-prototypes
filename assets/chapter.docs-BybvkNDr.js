import{u as s,j as e}from"./index-B5crmynl.js";import{M as a}from"./blocks-CnGEvhbV.js";import{C as r}from"./chapter.stories-BvjOAdRP.js";import"./iframe-CTcX3tQz.js";import"./preload-helper-PPVm8Dsz.js";function c(n){const t={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...s(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(a,{of:r,name:"Docs"}),`
`,e.jsx(t.h1,{id:"chapter",children:"Chapter"}),`
`,e.jsxs(t.p,{children:["The chapter content element renders a ",e.jsx(t.code,{children:"section"}),", which helps us separate the page's content, tell an effective story, and add custom styles to other content elements."]}),`
`,e.jsx(t.h2,{id:"markup-example",children:"Markup example"}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-html",children:`<section class="chapter chapter--primary">
    ...
</section>
`})}),`
`,e.jsx(t.h2,{id:"close-a-chapter",children:"Close a chapter"}),`
`,e.jsx(t.p,{children:'There is no "chapter end" content element. If we need to close a chapter, the easiest option is to create a new empty chapter. This will close the previous one, which might have had some custom classes, and create a new chapter, and thereby resetting all custom styles...'}),`
`,e.jsx(t.h2,{id:"options",children:"Options"}),`
`,e.jsxs(t.p,{children:["The chapter element by default has only the ",e.jsx(t.code,{children:"Chapter ID"}),' visible. To show the custom classes input we must add the following to the home page "Resources" tab: ',e.jsx(t.code,{children:"TCEFORM.tt_content.chapter_custom_classes.disabled = 0"})]}),`
`,e.jsxs(t.h3,{id:"chapter-id-required",children:["Chapter id ",e.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,e.jsxs(t.p,{children:["The ",e.jsx(t.code,{children:"Chapter ID"})," input field allows us to add a custom id to the chapter"]}),`
`,e.jsx(t.h3,{id:"custom-classes",children:"Custom classes"}),`
`,e.jsxs(t.p,{children:["The ",e.jsx(t.code,{children:"Chapter custom CSS classes"}),` input allows us to add custom modifier classes to the chapter element.
We can either choose from the standard classes or write our own custom modifier classes`]}),`
`,e.jsxs(t.p,{children:["Example: ",e.jsx(t.code,{children:"chapter--wide-columns chapter--red-background"})]}),`
`,e.jsxs(t.p,{children:["| ⚠️   The ",e.jsx(t.code,{children:"chapter"}),` class will be added automatically, so we don't need to add it to the custom classes |
|----------------------------------------------------------------------------------------------|`]}),`
`,e.jsx(t.h3,{id:"chapter-without-padding",children:"Chapter without padding"}),`
`,e.jsx(t.p,{children:"The chapters have by default some padding on the top and the bottom. If we need a chapter without any paddings we can either use an attribute or a custom class (so users can add it on the content element)"}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-html",children:`<section class="chapter" no-padding></section>

or

<section class="chapter chapter--no-padding"></section>
`})}),`
`,e.jsx(t.h3,{id:"chapter-background-color",children:"chapter background color"}),`
`,e.jsx(t.h3,{id:"chapter-font-color",children:"chapter font color"}),`
`,e.jsx(t.h3,{id:"chapter-minimum-height",children:"chapter minimum height"}),`
`,e.jsx(t.h3,{id:"chapter-vertical-position",children:"chapter vertical position"}),`
`,e.jsx(t.h3,{id:"chapter-background-media",children:"chapter background media"}),`
`,e.jsx(t.h3,{id:"chapter-background-media-scroll-typ",children:"chapter background media scroll typ"}),`
`,e.jsx(t.h3,{id:"chapter-padding-top",children:"chapter padding-top"}),`
`,e.jsx(t.h3,{id:"chapter-padding-bottom",children:"chapter padding-bottom"}),`
`,e.jsx(t.h3,{id:"chapter-margin-top",children:"chapter margin-top"}),`
`,e.jsx(t.h3,{id:"chapter-margin-bottom",children:"chapter margin-bottom"})]})}function p(n={}){const{wrapper:t}={...s(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(c,{...n})}):c(n)}export{p as default};
