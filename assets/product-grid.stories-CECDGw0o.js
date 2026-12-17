const n={title:"COMPONENTS/Product Grid",argTypes:{imageFormat:{table:{category:"Product grid card settings",defaultValue:{summary:"16-9"}},name:"Image format",description:"Set the product grid cards image format",options:["16-9","square"],control:{type:"radio"},required:!0},cardVariant:{table:{category:"Product grid card settings",defaultValue:{summary:"default"}},name:"Card variant",description:"Set the product grid cards element design",options:["default","primary","secondary","inverted"],control:{type:"radio"},required:!0}}};function c(e,t){return`
        <a class="image-card" href="#" image-format="${e}" card-variant="${t}">
            <figure class="image-card__figure">
                <img src="https://picsum.photos/400/400" alt="beautiful image" class="image-card__image">
            </figure>
            <h3 class="image-card__title">
                <toujou-icon class="icon" icon-name="arrow-right"></toujou-icon>
                Product name
            </h3>
        </a>
    `}const m=e=>{const a=document.createElement("toujou-image-card-grid");a.classList.add("image-card-grid");for(let i=0;i<4;i++){const d=c(e.imageFormat,e.cardVariant);a.insertAdjacentHTML("beforeend",d)}const o=document.createElement("main");return o.appendChild(a),o},r=m.bind({});r.args={imageFormat:"16-9",cardVariant:"default"};const s=["ProductGrid"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`(args: ProductGridStoryProps) => {
    const colNumber = 4;
    const toujouImageCardGrid = document.createElement('toujou-image-card-grid');
    toujouImageCardGrid.classList.add('image-card-grid');

    for (let i = 0; i < colNumber; i++) {
        const imageCard = createImageCardLink(args.imageFormat, args.cardVariant)
        toujouImageCardGrid.insertAdjacentHTML('beforeend', imageCard);
    }

    const mainEl = document.createElement('main');
    mainEl.appendChild(toujouImageCardGrid);

    return mainEl;
}`,...r.parameters?.docs?.source}}};const u=Object.freeze(Object.defineProperty({__proto__:null,ProductGrid:r,__namedExportsOrder:s,default:n},Symbol.toStringTag,{value:"Module"}));export{u as P};
