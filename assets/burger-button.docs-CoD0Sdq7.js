import{u as s,j as e}from"./index-B5crmynl.js";import{M as r}from"./blocks-CnGEvhbV.js";import{T as o}from"./topbar.stories-DkBv83hZ.js";import"./iframe-CTcX3tQz.js";import"./preload-helper-PPVm8Dsz.js";function i(t){const n={code:"code",h2:"h2",h3:"h3",p:"p",pre:"pre",...s(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{of:o,name:"Burger Button"}),`
`,e.jsx(n.h2,{id:"burger-button",children:"Burger button"}),`
`,e.jsx(n.p,{children:"The burger button is an element that allows us to open / close the main navigation menu on click"}),`
`,e.jsx(n.h2,{id:"markup-example",children:"Markup example:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<toujou-burger-button
    class="burger-button"
    role="button"
    aria-pressed="false"
    aria-haspopup="true"
    aria-controls="mainNavigation"
    aria-expanded="false"
    aria-label="Menu button"
    toggle-element-selector="#topbar"
>
    <span class="burger-button__line" line-position="top" aria-hidden="true" slot="content"></span>
    <span class="burger-button__line" line-position="middle" aria-hidden="true" slot="content"></span>
    <span class="burger-button__line" line-position="bottom" aria-hidden="true" slot="content"></span>
</toujou-burger-button>
`})}),`
`,e.jsx(n.h2,{id:"attributes",children:"Attributes"}),`
`,e.jsxs(n.h3,{id:"role-required",children:["role ",e.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,e.jsxs(n.p,{children:['The "role" attribute must be set to ',e.jsx(n.code,{children:"button"}),". This greatly improves the element's accessibility."]}),`
`,e.jsxs(n.h3,{id:"aria-pressed-required",children:["aria-pressed ",e.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,e.jsxs(n.p,{children:['The "aria-pressed" must be set to ',e.jsx(n.code,{children:"false"})," to improve the element's accessibility. Will be updated by the webcomponent."]}),`
`,e.jsxs(n.h3,{id:"aria-haspopup-required",children:["aria-haspopup ",e.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,e.jsxs(n.p,{children:['The "aria-haspopup" must be set to ',e.jsx(n.code,{children:"true"})," to improve the element's accessibility. Will be updated by the webcomponent."]}),`
`,e.jsxs(n.h3,{id:"aria-controls-required",children:["aria-controls ",e.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,e.jsxs(n.p,{children:[`The "aria-controls" must be set to the same value as the main navigation's id, for instance `,e.jsx(n.code,{children:"mainNavigation"}),"."]}),`
`,e.jsxs(n.h3,{id:"aria-expanded-required",children:["aria-expanded ",e.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,e.jsxs(n.p,{children:['The "aria-expanded" must be set to ',e.jsx(n.code,{children:"false"})," to improve the element's accessibility. Will be updated by the webcomponent."]}),`
`,e.jsxs(n.h3,{id:"aria-label-required",children:["aria-label ",e.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,e.jsxs(n.p,{children:['The "aria-label" must be set to a value to explains the user what the button is or does, like for instance ',e.jsx(n.code,{children:"Menu button"})," or ",e.jsx(n.code,{children:"Button to toggle the main navigation's visibility"}),"."]}),`
`,e.jsx(n.p,{children:"It should work with all different languages available on the website."}),`
`,e.jsxs(n.h3,{id:"toggle-element-selector-required",children:["toggle-element-selector ",e.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.code,{children:"toggle-element-selector"})," will be used by the webcomponent. This is the target element where the open navigation attribute will be added / removed."]}),`
`,e.jsxs(n.p,{children:["This element must be a valid css selector for an element on the page. As default we should use the ",e.jsx(n.code,{children:"#topbar"})," selector."]}),`
`,e.jsx(n.h2,{id:"events",children:"Events"}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.code,{children:"<burger-button>"})," element dispatches and reacts to some custom events."]}),`
`,e.jsx(n.h3,{id:"click-event",children:"click event"}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.code,{children:"<burger-button>"})," dispatches a custom ",e.jsx(n.code,{children:"toujou-burger-button-click"})," event each time it is clicked."]}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.code,{children:"toujou-burger-button-click"})," event also has the current state available under ",e.jsx(n.code,{children:"event.detail.state"}),"."]}),`
`,e.jsx(n.h3,{id:"topbar-breaking-point",children:"topbar breaking point"}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.code,{children:"<burger-button>"})," listens to the custom ",e.jsx(n.code,{children:"toujou-topbar-breakpoint-change"})," event (dispatched by the topbar element) and reacts by setting its ",e.jsx(n.code,{children:"state = false"})," whenever the window grows to desktop size."]}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.code,{children:"toujou-topbar-breakpoint-change"})," also carries the information if the new window is mobile on ",e.jsx(n.code,{children:"event.detail.state"}),". ",e.jsx(n.code,{children:"true"})," mean it is mobile"]})]})}function u(t={}){const{wrapper:n}={...s(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(i,{...t})}):i(t)}export{u as default};
