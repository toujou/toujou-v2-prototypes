import{u as r,j as e}from"./index-CRPybKER.js";import{M as t}from"./blocks-DcwY6Dte.js";import{S as c}from"./snackbar.stories-BtvPd1RN.js";import"./iframe-B85Ak9Zo.js";import"./preload-helper-PPVm8Dsz.js";function s(o){const n={code:"code",h1:"h1",h2:"h2",h4:"h4",hr:"hr",p:"p",pre:"pre",...r(),...o.components};return e.jsxs(e.Fragment,{children:[e.jsx(t,{of:c,name:"Docs"}),`
`,e.jsx(n.h1,{id:"snackbar",children:"snackbar"}),`
`,e.jsxs(n.p,{children:["| This is a copy of the documentation that we can find on the ",e.jsx(n.code,{children:"toujou-snackbar"})," component"]}),`
`,e.jsxs(n.p,{children:["| ⚠️ I noticed there is an error. The event should be ",e.jsx(n.code,{children:"toujou-add-snackbar"}),", not ",e.jsx(n.code,{children:"add-snackbar"}),` like on the documentation! |
|: --------------------------------------------------------------------|`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"💻 COPY"}),`
`,e.jsx(n.h1,{id:"toujou-snackbar",children:"toujou-snackbar"}),`
`,e.jsx(n.p,{children:"The toujou snackbar element is a way to provide brief messages / acknowledgements to the user."}),`
`,e.jsx(n.p,{children:"It may or may not require an action from the user."}),`
`,e.jsxs(n.p,{children:["We can customize the ",e.jsx(n.code,{children:"toujou-snackbar"})," type ('auto' or 'action'), message, duration and button properties, and use it with one of the available variants ('success', 'warning', 'error', 'info')."]}),`
`,e.jsxs(n.h2,{id:"add-snackbar-event",children:[e.jsx(n.code,{children:"add-snackbar"})," event"]}),`
`,e.jsxs(n.p,{children:["The toujou-snackbar element is triggered via the ",e.jsx(n.code,{children:"add-snackbar"}),` custom event (which can be dispatch by any other elements).
The `,e.jsx(n.code,{children:"add-snackbar"})," event needs:"]}),`
`,e.jsxs(n.p,{children:[`| Property | Type | Description | Accepted Values | Default | Required by |
|----------|------|-------------|-----------------|---------|-------------|
| `,e.jsx(n.code,{children:"message"}),` | String | Text that will be displayed in the snackbar | - | - | Always |
| `,e.jsx(n.code,{children:"type"}),` | String | This defines if the snackbar needs action from the user of if is temporary | 'action', 'auto' | - | always |
| `,e.jsx(n.code,{children:"buttonText"}),` | String | Defines the text on the button | - | 'OK' | action' |
| `,e.jsx(n.code,{children:"duration"}),` | Number | Number of milliseconds to show the snackbar | - | 3000 | 'auto' |
| `,e.jsx(n.code,{children:"variant"})," | String | Name of variant to use | 'success', 'warning', 'error', 'info' | - | - |"]}),`
`,e.jsxs(n.h2,{id:"example-of-add-snackbar-custom-events",children:["Example of ",e.jsx(n.code,{children:"add-snackbar"})," custom events"]}),`
`,e.jsx(n.h4,{id:"auto-snackbar",children:"'Auto' Snackbar."}),`
`,e.jsx(n.p,{children:"'Auto' Snackbars are dismissed automatically after a certain amount of time. The suggested values are between 3 and 10 seconds."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`const addSnackbarEvent = new CustomEvent('add-snackbar', {
   bubbles: true,
   composed: true,
   detail: {
      message: \`welcome to the bonus page!\`,
      type: 'auto',
      duration: 4000,
      variant: 'success'
   }
})
`})}),`
`,e.jsx(n.h4,{id:"action-snackbar",children:"'Action' Snackbar."}),`
`,e.jsx(n.p,{children:"'Action' Snackbars are not dismissed automatically. The user needs to take action to dismiss them."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`const addSnackbarEvent = new CustomEvent('add-snackbar', {
   bubbles: true,
   composed: true,
   detail: {
      message: \`Settings saved!\`,
      type: 'action',
      buttonText: 'Dismiss'
   }
})
`})}),`
`,e.jsx(n.h2,{id:"toujou-snackbar-custom-css-properties",children:"toujou-snackbar custom css properties"}),`
`,e.jsx(n.p,{children:"We can style the toujou-snackbar element by using custom css properties"}),`
`,e.jsxs(n.p,{children:["Style the ",e.jsx(n.code,{children:"toujou-snackbar"})," element:"]}),`
`,e.jsxs(n.p,{children:[`| Property | Description | Default |
|----------|-------------|---------|
| --toujou-snackbar-bg-color | Set `,e.jsx(n.code,{children:"background-color"}),` of the element | #2c2c2c |
| --toujou-snackbar-border | Set `,e.jsx(n.code,{children:"border"}),` of the element | 1px solid --bg-color |
| --toujou-snackbar-display | Set `,e.jsx(n.code,{children:"display"}),` of the element | flex |
| --toujou-snackbar-width | Set `,e.jsx(n.code,{children:"width"}),` of the element | calc(100% - 2rem) |
| --toujou-snackbar-max-width | Set `,e.jsx(n.code,{children:"max-width"}),` of the element | 640px |
| --toujou-snackbar-position | Set `,e.jsx(n.code,{children:"position"}),` of the element | fixed |
| --toujou-snackbar-bottom | Set `,e.jsx(n.code,{children:"bottom"}),` of the element | 1rem |
| --toujou-snackbar-left | Set `,e.jsx(n.code,{children:"left"}),` of the element | 1rem |
| --toujou-snackbar-padding | Set `,e.jsx(n.code,{children:"padding"}),` of the element | 1rem |
| --toujou-snackbar-border-radius | Set `,e.jsx(n.code,{children:"border-radius"}),` of the element | .25rem |
| --toujou-snackbar-z-index | Set `,e.jsx(n.code,{children:"z-index"}),` of the element | 100 |
| --toujou-snackbar-transform | Set `,e.jsx(n.code,{children:"transform"}),` of the element | translateY(calc(100% - 1rem)) |
| --toujou-snackbar-opacity | Set `,e.jsx(n.code,{children:"opacity"}),` of the element | 0 |
| --toujou-snackbar-transition | Set `,e.jsx(n.code,{children:"transition"})," of the element | all .25s ease-out |"]}),`
`,e.jsxs(n.p,{children:["Style the ",e.jsx(n.code,{children:"toujou-snackbar[visible]"}),":"]}),`
`,e.jsxs(n.p,{children:[`| Property | Description | Default |
|----------|-------------|---------|
| --toujou-snackbar-visible-transform | Set `,e.jsx(n.code,{children:"transform"})," of the element with ",e.jsx(n.code,{children:"visible"}),` attribute | translateY(0) |
| --toujou-snackbar-visible-opacity | Set `,e.jsx(n.code,{children:"opacity"})," of the element with ",e.jsx(n.code,{children:"visible"})," attribute | 1 |"]}),`
`,e.jsxs(n.p,{children:["Style the ",e.jsx(n.code,{children:".snackbar__message"})," inside the ",e.jsx(n.code,{children:"toujou-snackbar"})," element"]}),`
`,e.jsxs(n.p,{children:[`| Property | Description | Default |
|----------|-------------|---------|
| --toujou-snackbar-message-grow | Set `,e.jsx(n.code,{children:"flex-grow"})," of the ",e.jsx(n.code,{children:".snackbar__message"}),` | 1 |
| --toujou-snackbar-message-color | Set `,e.jsx(n.code,{children:"color"})," of the ",e.jsx(n.code,{children:".snackbar__message"}),` | white |
| --toujou-snackbar-message-margin | Set `,e.jsx(n.code,{children:"margin"})," of the ",e.jsx(n.code,{children:".snackbar__message"}),` | 0 |
| --toujou-snackbar-message-padding | Set `,e.jsx(n.code,{children:"padding"})," of the ",e.jsx(n.code,{children:".snackbar__message"})," | 0 1rem 0 0 |"]}),`
`,e.jsxs(n.p,{children:["Style the ",e.jsx(n.code,{children:".snackbar__button"})," inside the ",e.jsx(n.code,{children:"toujou-snackbar"})," element"]}),`
`,e.jsxs(n.p,{children:[`| Property | Description | Default |
|----------|-------------|---------|
| --toujou-snackbar-button-border | Set `,e.jsx(n.code,{children:"border"})," of the ",e.jsx(n.code,{children:".snackbar__button"}),` | none |
| --toujou-snackbar-button-bg | Set `,e.jsx(n.code,{children:"background"})," of the ",e.jsx(n.code,{children:".snackbar__button"}),` | none |
| --toujou-snackbar-button-font-size | Set `,e.jsx(n.code,{children:"font-size"})," of the ",e.jsx(n.code,{children:".snackbar__button"}),` | .875rem |
| --toujou-snackbar-button-text-transform | Set `,e.jsx(n.code,{children:"text-transform"})," of the ",e.jsx(n.code,{children:".snackbar__button"}),` | uppercase |
| --toujou-snackbar-button-color| Set `,e.jsx(n.code,{children:"color"})," of the ",e.jsx(n.code,{children:".snackbar__button"}),` | --primary-color |
| --toujou-snackbar-button-margin | Set `,e.jsx(n.code,{children:"margin"})," of the ",e.jsx(n.code,{children:".snackbar__button"}),` | 0 |
| --toujou-snackbar-button-outline | Set `,e.jsx(n.code,{children:"outline"})," of the ",e.jsx(n.code,{children:".snackbar__button"})," | none |"]}),`
`,e.jsxs(n.p,{children:["Style the ",e.jsx(n.code,{children:".snackbar__button:hover"})," inside the ",e.jsx(n.code,{children:"toujou-snackbar"})," element"]}),`
`,e.jsxs(n.p,{children:[`| Property | Description | Default |
|----------|-------------|---------|
| --toujou-snackbar-button-hover-cursor | Set `,e.jsx(n.code,{children:"cursor"})," of the ",e.jsx(n.code,{children:".snackbar__button:hover"}),` | pointer |
| --toujou-snackbar-button-hover-opacity | Set `,e.jsx(n.code,{children:"opacity"})," of the ",e.jsx(n.code,{children:".snackbar__button:hover"})," | .75 |"]}),`
`,e.jsx(n.h2,{id:"variants",children:"Variants"}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.code,{children:"toujou-snackbar"})," element has 5 variants: 'default', 'success', 'warning', 'error' and 'info'."]}),`
`,e.jsxs(n.p,{children:["To choose the variant you want to use you just need to add the ",e.jsx(n.code,{children:"variant"})," property to the ",e.jsx(n.code,{children:"add-snackbar"})," custom event."]}),`
`,e.jsxs(n.p,{children:["If there is no ",e.jsx(n.code,{children:"variant"})," property, the default variant will be used with the element's default styles."]}),`
`,e.jsx(n.h2,{id:"variant-styles",children:"Variant styles"}),`
`,e.jsx(n.p,{children:"You can also customize some variant styles using custom CSS variables."}),`
`,e.jsx(n.h4,{id:"success-variant",children:"Success Variant"}),`
`,e.jsx(n.p,{children:"Should be used to show a success message to the user, for instance a 'successfully saved' message."}),`
`,e.jsxs(n.p,{children:[`| Property | Description | Default |
|----------|-------------|---------|
| --toujou-snackbar-success-border | Set `,e.jsx(n.code,{children:"border"})," of the ",e.jsx(n.code,{children:"toujou-snackbar[success]"}),` | 1px solid --success-color |
| --toujou-snackbar-success-message-color | Set `,e.jsx(n.code,{children:"color"})," of the ",e.jsx(n.code,{children:"toujou-snackbar[success] .snackbar__message"}),` | --success-color |
| --toujou-snackbar-success-button-color | Set `,e.jsx(n.code,{children:"color"})," of the ",e.jsx(n.code,{children:"toujou-snackbar[success] .snackbar__button"})," | white |"]}),`
`,e.jsx(n.h4,{id:"warning-variant",children:"Warning Variant"}),`
`,e.jsx(n.p,{children:"Should be used to show a warning message to the user, for instance a 'your consent expires tomorrow' message"}),`
`,e.jsxs(n.p,{children:[`| Property | Description | Default |
|----------|-------------|---------|
| --toujou-snackbar-warning-border | Set `,e.jsx(n.code,{children:"border"})," of the ",e.jsx(n.code,{children:"toujou-snackbar[warning]"}),` | 1px solid --warning-color |
| --toujou-snackbar-warning-message-color | Set `,e.jsx(n.code,{children:"color"})," of the ",e.jsx(n.code,{children:"toujou-snackbar[warning] .snackbar__message"}),` | --warning-color |
| --toujou-snackbar-warning-button-color | Set `,e.jsx(n.code,{children:"color"})," of the ",e.jsx(n.code,{children:"toujou-snackbar[warning] .snackbar__button"})," | white |"]}),`
`,e.jsx(n.h4,{id:"error-variant",children:"Error Variant"}),`
`,e.jsx(n.p,{children:"Should be used to show an error message to the user, for instance 'there was an error while saving your settings' message"}),`
`,e.jsxs(n.p,{children:[`| Property | Description | Default |
|----------|-------------|---------|
| --toujou-snackbar-error-border | Set `,e.jsx(n.code,{children:"border"})," of the ",e.jsx(n.code,{children:"toujou-snackbar[error]"}),` | 1px solid --error-color |
| --toujou-snackbar-error-message-color | Set `,e.jsx(n.code,{children:"color"})," of the ",e.jsx(n.code,{children:"toujou-snackbar[error] .snackbar__message"}),` | --error-color |
| --toujou-snackbar-error-button-color | Set `,e.jsx(n.code,{children:"color"})," of the ",e.jsx(n.code,{children:"toujou-snackbar[error] .snackbar__button"})," | white |"]}),`
`,e.jsx(n.h4,{id:"info-variant",children:"Info Variant"}),`
`,e.jsx(n.p,{children:"Should be used to show an information message to the user, for instance 'there is a new update available'"}),`
`,e.jsxs(n.p,{children:[`| Property | Description | Default |
|----------|-------------|---------|
| --toujou-snackbar-info-border | Set `,e.jsx(n.code,{children:"border"})," of the ",e.jsx(n.code,{children:"toujou-snackbar[info]"}),` | 1px solid #81d4fa |
| --toujou-snackbar-info-message-color | Set `,e.jsx(n.code,{children:"color"})," of the ",e.jsx(n.code,{children:"toujou-snackbar[info] .snackbar__message"}),` | #81d4fa |
| --toujou-snackbar-info-button-color | Set `,e.jsx(n.code,{children:"color"})," of the ",e.jsx(n.code,{children:"toujou-snackbar[info] .snackbar__button"})," | white |"]})]})}function l(o={}){const{wrapper:n}={...r(),...o.components};return n?e.jsx(n,{...o,children:e.jsx(s,{...o})}):s(o)}export{l as default};
