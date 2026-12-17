import{u as l,j as t}from"./index-C-o2a2qR.js";import{M as a}from"./blocks-CMJ9ceIb.js";import{T as r}from"./table.stories-DBOwXJt6.js";import"./iframe-CuMWFR1K.js";import"./preload-helper-PPVm8Dsz.js";function d(n){const e={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",ul:"ul",...l(),...n.components};return t.jsxs(t.Fragment,{children:[t.jsx(a,{of:r,name:"Docs"}),`
`,t.jsx(e.h1,{id:"table",children:"table"}),`
`,t.jsxs(e.p,{children:["The table element renders a table on the page. To improve how it is rendered in smaller devices we must wrap it on a ",t.jsx(e.code,{children:"toujou-table-wrapper"})," element"]}),`
`,t.jsx(e.h2,{id:"markup-example",children:"Markup example"}),`
`,t.jsx(e.pre,{children:t.jsx(e.code,{className:"language-html",children:`<toujou-table-container class="table-container">
    <table text-alignment="\${args.tableAlignment}" class="table">
        <caption class="table__caption">
            This is a caption
            <span class="table__summary">This is a beautiful summary</span>
        </caption>
        <tr>
            <td>&nbsp;</td>
            <td>Knocky</td>
            <td>Flor</td>
            <td>Ella</td>
            <td>Juan</td>
        </tr>
        <tr>
            <th>Breed</th>
            <td>Jack Russell</td>
            <td>Poodle</td>
            <td>Streetdog</td>
            <td>Cocker Spaniel</td>
        </tr>
        <tr>
            <th>Age</th>
            <td>16</td>
            <td>9</td>
            <td>10</td>
            <td>5</td>
        </tr>
        <tr>
            <th>Owner</th>
            <td>Mother-in-law</td>
            <td>Me</td>
            <td>Me</td>
            <td>Sister-in-law</td>
        </tr>
        <tr>
            <th>Eating Habits</th>
            <td>Eats everyone's leftovers</td>
            <td>Nibbles at food</td>
            <td>Hearty eater</td>
            <td>Will eat till he explodes</td>
        </tr>
    </table>
</toujou-table-container>
`})}),`
`,t.jsx(e.h2,{id:"attributes",children:"Attributes"}),`
`,t.jsxs(e.p,{children:["The ",t.jsx(e.code,{children:"table"})," element accepts a ",t.jsx(e.code,{children:"text-alignment"})," attribute, which defines the text alignment for all elements inside the table (including caption, summary, ...)"]}),`
`,t.jsx(e.p,{children:"Accepted values are:"}),`
`,t.jsxs(e.ul,{children:[`
`,t.jsx(e.li,{children:t.jsx(e.code,{children:"none"})}),`
`,t.jsx(e.li,{children:t.jsx(e.code,{children:"center"})}),`
`,t.jsx(e.li,{children:t.jsx(e.code,{children:"left"})}),`
`,t.jsx(e.li,{children:t.jsx(e.code,{children:"right"})}),`
`]})]})}function m(n={}){const{wrapper:e}={...l(),...n.components};return e?t.jsx(e,{...n,children:t.jsx(d,{...n})}):d(n)}export{m as default};
