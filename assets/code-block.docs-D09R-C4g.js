import{u as s,j as e}from"./index-B5crmynl.js";import{M as c}from"./blocks-CnGEvhbV.js";import{C as i}from"./code-block.stories-F7YEugjR.js";import"./iframe-CTcX3tQz.js";import"./preload-helper-PPVm8Dsz.js";function t(o){const n={a:"a",code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...s(),...o.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{of:i,name:"Docs"}),`
`,e.jsx(n.h1,{id:"code-block",children:"Code block"}),`
`,e.jsx(n.p,{children:"The code block is a content element that can be added to any page to display a syntax highlighted code example"}),`
`,e.jsx(n.p,{children:"By default, it is not available to all installations, it must be installed extra."}),`
`,e.jsx(n.p,{children:"Users can add the code snippet and choose the language on the content element itself."}),`
`,e.jsx(n.h2,{id:"markup-example",children:"Markup example"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<toujou-code-block class="code-block">
    <pre class="code-block__pre">
        <code class="code-block__code hljs javascript">
            ...code snippet...
        </code>
    </pre>
    <span class="code-block__language-tag">Javascript</span>
</toujou-code-block>
`})}),`
`,e.jsx(n.h2,{id:"syntax-highlighter",children:"Syntax highlighter"}),`
`,e.jsxs(n.p,{children:["The highlighting is done with ",e.jsx(n.a,{href:"https://highlightjs.org/",rel:"nofollow",children:"highlight.js"}),", by default using the Dracula theme."]}),`
`,e.jsx(n.h2,{id:"code-block-extension",children:"Code Block extension"}),`
`,e.jsxs(n.p,{children:["There is documentation on how to install and configure it on the ",e.jsx(n.a,{href:"https://code.dfau.de/toujou/codeblock",rel:"nofollow",children:"Code Block extension repo"})]}),`
`,e.jsx(n.h2,{id:"how-to-customize",children:"How to customize"}),`
`,e.jsxs(n.p,{children:[`On the customizations the syntax highlighting should be changed via:
`,e.jsx(n.code,{children:"tt_content.codeblock.20.settings.pathToCssFile"})]})]})}function p(o={}){const{wrapper:n}={...s(),...o.components};return n?e.jsx(n,{...o,children:e.jsx(t,{...o})}):t(o)}export{p as default};
