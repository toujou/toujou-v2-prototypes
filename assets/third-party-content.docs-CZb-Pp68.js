import{u as i,j as e}from"./index-B5crmynl.js";import{M as r}from"./blocks-CnGEvhbV.js";import{T as s}from"./third-party-content.stories-9bULmzYW.js";import"./iframe-CTcX3tQz.js";import"./preload-helper-PPVm8Dsz.js";function o(n){const t={code:"code",h1:"h1",h2:"h2",h4:"h4",li:"li",p:"p",pre:"pre",ul:"ul",...i(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{of:s,name:"Docs"}),`
`,e.jsx(t.h1,{id:"toujou-third-party-content",children:"<toujou-third-party-content>"}),`
`,e.jsxs(t.p,{children:["[Docs copied from the ",e.jsx(t.code,{children:"toujou-third-party-content"})," webcomponent]"]}),`
`,e.jsx(t.p,{children:"This element was created as a wrapper for the different kinds of external content."}),`
`,e.jsx(t.p,{children:"Its function is to block or show the content, according the the user's consents:"}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsx(t.li,{children:"If consent was given, the content may load"}),`
`,e.jsx(t.li,{children:`if not, the content should not load and in it's place there should be a placeholder
with buttons to make it possible for the user to alter the consent settings`}),`
`]}),`
`,e.jsx(t.p,{children:"At the moment we can use the consent with video, maps and external HTML elements (for which we also have separate consents)."}),`
`,e.jsxs(t.h2,{id:"toujou-third-party-content-example",children:[e.jsx(t.code,{children:"<toujou-third-party-content>"})," example"]}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-html",children:`<toujou-third-party-content contentType="video">
    <template>
        <f:render section="Video" arguments="{_all}"/>
    </template>

    <div class="third-party-content__placeholder" slot="placeholder">
        <p class="third-party-content__message">
            {f:translate(key:'LLL:EXT:toujou/Resources/Private/Language/Frontend.xlf:trackingconsent.placeholder.message')}</p>
        <div class="third-party-content__button-container">
            <button class="button button--primary third-party-content__button" ttpc-showcontentonce>{f:translate(key:'LLL:EXT:toujou/Resources/Private/Language/Frontend.xlf:trackingconsent.placeholder.button_once_text')}</button>
            <toujou-consent class="consent"
                            consentType="video"
                            consentLifetime="{themeData.trackingconsent_externals_lifetime}"
                            listenTo="click"
                            listenOn=".consent__button"
                            snackbarMessage="{videoSnackbarMessage}">
                <button class="button button--primary third-party-content__button consent__button" allowcontenttype>{f:translate(key:'LLL:EXT:toujou/Resources/Private/Language/Frontend.xlf:trackingconsent.placeholder.button_all_text')}</button>
            </toujou-consent>
        </div>
    </div>

    <!--  This is a container for some elements that need to be rendered in the Light DOM  -->
    <div class="toujou-third-party-content__templated-content"></div>

</toujou-third-party-content>
`})}),`
`,e.jsxs(t.h2,{id:"toujou-third-party-content-types",children:[e.jsx(t.code,{children:"<toujou-third-party-content>"})," types"]}),`
`,e.jsx(t.p,{children:"There are currently 3 types: 'video', 'maps' and 'html'"}),`
`,e.jsxs(t.p,{children:["We define it with the ",e.jsx(t.code,{children:"contentType"})," attribute, like on the example above."]}),`
`,e.jsxs(t.p,{children:["The ",e.jsx(t.code,{children:"contentType"})," attribute is ",e.jsx(t.code,{children:"required"}),"."]}),`
`,e.jsxs(t.h2,{id:"toujou-third-party-content-structure",children:[e.jsx(t.code,{children:"<toujou-third-party-content>"})," structure"]}),`
`,e.jsxs(t.p,{children:["The ",e.jsx(t.code,{children:"<toujou-third-party-content>"})," has 3 distinct parts:"]}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsx(t.li,{children:"template"}),`
`,e.jsx(t.li,{children:"placeholder"}),`
`,e.jsx(t.li,{children:"templated-content"}),`
`]}),`
`,e.jsxs(t.h4,{id:"toujou-third-party-content-template-section",children:[e.jsx(t.code,{children:"<toujou-third-party-content"})," template section"]}),`
`,e.jsxs(t.p,{children:["This section holds the content that we want to block / show inside a ",e.jsx(t.code,{children:"<template>"}),` tag.
This content will only load if there is the correct consent for it.`]}),`
`,e.jsxs(t.h4,{id:"toujou-third-party-content-placeholder-section",children:[e.jsx(t.code,{children:"<toujou-third-party-content>"})," placeholder section"]}),`
`,e.jsx(t.p,{children:`The placeholder section is where we can define what is shown as placeholder.
It may have any kind of content, like texts, images, buttons,...`}),`
`,e.jsx(t.p,{children:"The placeholder section is only visible while there isn't the consent for the third-party content."}),`
`,e.jsxs(t.p,{children:["It must have the ",e.jsx(t.code,{children:'slot="placeholder"'})," attribute."]}),`
`,e.jsxs(t.h4,{id:"toujou-third-party-content-templated-content-section",children:[e.jsx(t.code,{children:"<toujou-third-party-content>"})," templated-content section"]}),`
`,e.jsxs(t.p,{children:["The templated-content section is ",e.jsx(t.code,{children:"required"}),", and should be left empty."]}),`
`,e.jsxs(t.p,{children:["It must have the class ",e.jsx(t.code,{children:"toujou-third-party-content__templated-content"}),"."]}),`
`,e.jsx(t.p,{children:"Any content you place inside this section will be removed during render."}),`
`,e.jsxs(t.h2,{id:"toujou-third-party-content-styles",children:[e.jsx(t.code,{children:"<toujou-third-party-content>"})," styles"]}),`
`,e.jsx(t.p,{children:`Some elements, like the contents of the placeholder section, are on the Light DOM, so they can be styled with normal css.
On the other hand, some elements can only be styled using CSS Custom Properties`}),`
`,e.jsxs(t.p,{children:[`| Property | Description | Default |
|----------|-------------|---------|
| --toujou-third-party-content-display | Set `,e.jsx(t.code,{children:"display"}),` of the element | block |
| --toujou-third-party-content-position | Set `,e.jsx(t.code,{children:"position"}),` of the element | relative |
| --toujou-third-party-content-top | Set `,e.jsx(t.code,{children:"top"}),` of the element | 0 |
| --toujou-third-party-content-left | Set `,e.jsx(t.code,{children:"left"}),` of the element | 0 |
| --toujou-third-party-content-height | Set `,e.jsx(t.code,{children:"height"}),` of the element | 100% |
| --toujou-third-party-content-width | Set `,e.jsx(t.code,{children:"width"}),` of the element | 100% |
| --toujou-third-party-content-maps-position | Set `,e.jsx(t.code,{children:"position"}),` of the element with attribute [contenttype="maps"]| absolute |
| --toujou-third-party-content-iframe-border | Set `,e.jsx(t.code,{children:"border"}),` of iframe inside the element | none |
| --toujou-third-party-content-iframe-position | Set `,e.jsx(t.code,{children:"position"}),` of iframe inside the element | absolute |
| --toujou-third-party-content-iframe-height | Set `,e.jsx(t.code,{children:"height"}),` of iframe inside the element | 100% |
| --toujou-third-party-content-iframe-width | Set `,e.jsx(t.code,{children:"width"}),` of iframe inside the element | 100% |
| --toujou-third-party-content-html-iframe-position | Set `,e.jsx(t.code,{children:"position"}),' of iframe inside the element with attribute [contenttype="html"]| relative |']}),`
`,e.jsxs(t.p,{children:[`Please notice that some content elements need different properties according to the content type (because of the content's own styles and requirements).
An example if the `,e.jsx(t.code,{children:"iframe position"})," property for video, maps and for html elements."]})]})}function p(n={}){const{wrapper:t}={...i(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(o,{...n})}):o(n)}export{p as default};
