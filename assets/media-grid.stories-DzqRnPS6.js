const d={title:"COMPONENTS/Media/Media Grid",argTypes:{mediaType:{table:{category:"Single media settings"},name:"Media type",description:"Choose media type to display",options:["image","video"],control:{type:"radio"},required:!0},numberOfCols:{table:{category:"Single media settings",defaultValue:{summary:"2"}},name:"Number of columns",description:"Choose the number of columns for the media grid",options:[1,2,3,4],control:{type:"radio"},required:!0}}};function s(a){const i=document.createElement("toujou-single-media");if(i.classList.add("single-media"),a==="image"){const e=document.createElement("img");e.classList.add("single-media__image"),e.setAttribute("src","https://picsum.photos/1600/900"),e.setAttribute("alt","Nice image"),i.appendChild(e)}else{const e=document.createElement("video");e.classList.add("single-media__video"),e.setAttribute("type","video/mp4"),e.setAttribute("controls",""),e.setAttribute("src","http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"),i.appendChild(e)}const t=`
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
    `;return i.innerHTML+=t,i}const r=a=>{const i=document.createElement("main"),t=document.createElement("toujou-media-grid");t.classList.add("media-grid"),t.setAttribute("media-grid-column-number",a.numberOfCols.toString());for(let e=0;e<a.numberOfCols;e++){const n=s(a.mediaType);t.appendChild(n)}return i.appendChild(t),i},o=r.bind({});o.args={mediaType:"image",numberOfCols:2};const m=["MediaGrid"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`(args: SingleMediaStoryProps) => {
    const mainEl = document.createElement('main');
    const mediaGrid = document.createElement('toujou-media-grid');
    mediaGrid.classList.add('media-grid');
    mediaGrid.setAttribute('media-grid-column-number', args.numberOfCols.toString());

    for(let i = 0; i < args.numberOfCols; i++) {
        const mediaEl = createMediaElement(args.mediaType);
        mediaGrid.appendChild(mediaEl)
    }

    mainEl.appendChild(mediaGrid);

    return mainEl;
}`,...o.parameters?.docs?.source}}};const c=Object.freeze(Object.defineProperty({__proto__:null,MediaGrid:o,__namedExportsOrder:m,default:d},Symbol.toStringTag,{value:"Module"}));export{c as M};
