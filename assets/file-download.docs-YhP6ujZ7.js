import{u as a,j as e}from"./index-Q7bqQqrB.js";import"./iframe-N6yAUVnu.js";import"./preload-helper-PPVm8Dsz.js";function l(i){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...a(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.h1,{id:"toujou-file-downloads",children:"Toujou File Downloads"}),`
`,e.jsx(n.p,{children:"The File Downloads component allows editors to display downloadable files in two different layouts (each a content element):"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"File Downloads as List"})," – displays files in a vertical list."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"File Downloads as Grid"})," – displays files in a grid layout."]}),`
`]}),`
`,e.jsx(n.p,{children:"Both content elements share the same functionality and available options. The only difference is how the files are arranged."}),`
`,e.jsx(n.h2,{id:"markup-example",children:"Markup example"}),`
`,e.jsx(n.p,{children:"The File Downloads component uses a wrapper element with a list of downloadable files."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<div class="file-downloads" data-file-downloads-layout="list">
    <ul class="file-downloads__list">
        <li class="file-downloads-item">
            <div class="file-downloads-item__content">
                <span
                    class="file-type-icon file-downloads-item__icon"
                    data-extension="pdf"
                    data-mimetype="application/pdf"
                    aria-hidden="true"
                ></span>

                <h3 class="file-downloads-item__title">Example document</h3>

                <div class="file-downloads-item__meta" id="fd-meta-1">
                    <span class="file-downloads-item__meta-info file-downloads-item__extension">
                        <span class="visually-hidden">Dateityp</span>
                        pdf
                    </span>

                    <span class="file-downloads-item__meta-info file-downloads-item__size">
                        <span class="visually-hidden">Dateigröße</span>
                        1 MB
                    </span>
                </div>

                <a
                    class="button button--primary button--shadow file-downloads-item__button"
                    aria-label="Herunterladen: Example document"
                    aria-describedby="fd-meta-1"
                    download=""
                    href="/fileadmin/example.pdf"
                >
                    Herunterladen
                </a>
            </div>
        </li>
    </ul>
</div>
`})}),`
`,e.jsx(n.h2,{id:"layout",children:"Layout"}),`
`,e.jsxs(n.p,{children:["The layout is controlled by the ",e.jsx(n.code,{children:"data-file-downloads-layout"})," attribute on the wrapper element."]}),`
`,e.jsxs(n.p,{children:[`| Layout | Attribute                          |
|--------|------------------------------------|
| List   | `,e.jsx(n.code,{children:'data-file-downloads-layout="list"'}),` |
| Grid   | `,e.jsx(n.code,{children:'data-file-downloads-layout="grid"'})," |"]}),`
`,e.jsx(n.h2,{id:"file-item",children:"File item"}),`
`,e.jsxs(n.p,{children:["Each downloadable file is represented by a ",e.jsx(n.code,{children:"<li>"})," element with the ",e.jsx(n.code,{children:"file-downloads-item"})," class."]}),`
`,e.jsx(n.h3,{id:"thumbnail",children:"Thumbnail"}),`
`,e.jsx(n.p,{children:"An optional thumbnail can be displayed instead of the file type icon."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<img
    class="file-downloads-item__thumbnail"
    src="/fileadmin/example.jpg"
    height="48"
    width="48"
    alt=""
    aria-hidden="true"
>
`})}),`
`,e.jsx(n.h3,{id:"metadata",children:"Metadata"}),`
`,e.jsxs(n.p,{children:["The metadata displays the file extension and file size. It is associated with the download links through the ",e.jsx(n.code,{children:"aria-describedby"})," attribute."]}),`
`,e.jsx(n.h3,{id:"description",children:"Description"}),`
`,e.jsx(n.p,{children:"An optional description can be displayed below the file metadata."}),`
`,e.jsx(n.h3,{id:"download-button",children:"Download button"}),`
`,e.jsxs(n.p,{children:["Each file item includes a download button with the ",e.jsx(n.code,{children:"file-downloads-item__button"})," class. Its accessible label should identify the file being downloaded."]})]})}function o(i={}){const{wrapper:n}={...a(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(l,{...i})}):l(i)}export{o as default};
