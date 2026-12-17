import{u as r,j as n}from"./index-B5crmynl.js";import{M as a}from"./blocks-CnGEvhbV.js";import{L as s}from"./location-finder.stories-CgdAts9u.js";import"./iframe-CTcX3tQz.js";import"./preload-helper-PPVm8Dsz.js";function t(e){const o={code:"code",h1:"h1",h2:"h2",pre:"pre",...r(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(a,{of:s,name:"Docs"}),`
`,n.jsx(o.h1,{id:"location-finder",children:"Location finder"}),`
`,n.jsx(o.h2,{id:"example-from-toujou",children:"Example from TOUJOU"}),`
`,n.jsx(o.pre,{children:n.jsx(o.code,{className:"language-html",children:`<toujou-location-finder
    class="location-finder"
    bounds="{mapBounds}"
    teaserUrl="{teaserUrl}"
    geoJsonUrl="{geoJsonUrl}"
    filterParams="{filterParams}"
    map-style="mapbox://styles/mapbox/light-v10"
    access-token="pk.eyJ1IjoiZGZhdSIsImEiOiJjbDdyanc5aHUwZzA2M29wMmM4cjJud2IxIn0.EtfjXD2re5QUhatJJoKPYg">
    <f:render partial="Content/LocationFinder/Layers" />
</toujou-location-finder>
`})})]})}function u(e={}){const{wrapper:o}={...r(),...e.components};return o?n.jsx(o,{...e,children:n.jsx(t,{...e})}):t(e)}export{u as default};
