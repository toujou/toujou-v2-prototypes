import{u as s,j as e}from"./index-Q7bqQqrB.js";import{M as o}from"./blocks-DdO59GqM.js";import{T as a}from"./teaser.stories-CTDCcKck.js";import"./iframe-N6yAUVnu.js";import"./preload-helper-PPVm8Dsz.js";function t(i){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...s(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:a,name:"Docs"}),`
`,e.jsx(n.h1,{id:"teaser",children:"teaser"}),`
`,e.jsx(n.p,{children:"The teaser element render an image and a text side by side (in a column on mobile)."}),`
`,e.jsx(n.h2,{id:"markup-example",children:"Markup Example"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<toujou-teaser class="teaser" teaser-type="cinema" image-width="50" image-side="left" element-design="primary">
    <div class="teaser__figure">
        <img class="teaser__image" src="https://picsum.photos/1024" alt="nice image" />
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
    </div>
    <div class="teaser__content">
        <h3>Nice headline</h3>
        <p>This is a simple element containing a headline and this text. There are no restrictions for the amount of content. So feel free to add as much information as long as it helps your story or your customer.</p>
    </div>
</toujou-teaser>
`})}),`
`,e.jsx(n.h2,{id:"attribute",children:"Attribute"}),`
`,e.jsx(n.p,{children:"There are a couple of attributes that allow us to customize the teasers"}),`
`,e.jsx(n.h3,{id:"teaser-type",children:"teaser-type"}),`
`,e.jsxs(n.p,{children:["When the ",e.jsx(n.code,{children:"teaser-type"})," is set to ",e.jsx(n.code,{children:"cinema"})," the teaser image will have a 16:9 format. If it is set to ",e.jsx(n.code,{children:"media"})," the teaser image will have its natural format."]}),`
`,e.jsxs(n.p,{children:["Possible values are ",e.jsx(n.code,{children:"cinema"})," and ",e.jsx(n.code,{children:"media"}),"."]}),`
`,e.jsx(n.p,{children:"This attribute is set depending on the chosen content element."}),`
`,e.jsx(n.h3,{id:"image-width",children:"image-width"}),`
`,e.jsx(n.p,{children:"This attribute defines how wide the teaser image in relation to the teaser it self."}),`
`,e.jsxs(n.p,{children:["Possible values are ",e.jsx(n.code,{children:"50"}),", ",e.jsx(n.code,{children:"33"}),", ",e.jsx(n.code,{children:"66"})," (which refer to width percentage)"]}),`
`,e.jsx(n.p,{children:"This attribute is set depending on the chosen content element."}),`
`,e.jsx(n.h3,{id:"image-side",children:"image-side"}),`
`,e.jsx(n.p,{children:"This attribute changes if the image is rendered on the right or left side of the teaser."}),`
`,e.jsxs(n.p,{children:["Possible values are ",e.jsx(n.code,{children:"left"})," and ",e.jsx(n.code,{children:"right"}),"."]}),`
`,e.jsx(n.p,{children:"This attribute is set depending on the chosen content element."}),`
`,e.jsx(n.h3,{id:"element-design",children:"element-design"}),`
`,e.jsx(n.p,{children:"This attribute changes the design of the teaser element, by changing the background and text colors"}),`
`,e.jsxs(n.p,{children:["Possible values are ",e.jsx(n.code,{children:"default"}),", ",e.jsx(n.code,{children:"primary"}),", ",e.jsx(n.code,{children:"secondary"})," and  ",e.jsx(n.code,{children:"inverted"})]})]})}function m(i={}){const{wrapper:n}={...s(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(t,{...i})}):t(i)}export{m as default};
