const r={title:"COMPONENTS/Rating Stars",argTypes:{rating:{table:{category:"Rating stars",defaultValue:{summary:"4.4"}},name:"Rating value",description:"Set a value for the rating",control:{type:"number",min:0,max:5,step:.1},required:!0},suffix:{table:{category:"Rating stars"},name:"Rating suffix",description:"Set a suffix for the rating"}}},s=a=>`
        <toujou-rating-stars
            class="rating-stars"
            rating-value="${a.rating}"
            rating-total="5"
            rating-suffix="${a.suffix}"
            aria-label="${a.rating} out of 5 stars"
        ></toujou-rating-stars>
    `,t=s.bind({});t.args={rating:4.4,suffix:""};const n=["RatingStars"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: RatingStarsStoryProps) => {
    return \`
        <toujou-rating-stars
            class="rating-stars"
            rating-value="\${args.rating}"
            rating-total="5"
            rating-suffix="\${args.suffix}"
            aria-label="\${args.rating} out of 5 stars"
        ></toujou-rating-stars>
    \`;
}`,...t.parameters?.docs?.source}}};const e=Object.freeze(Object.defineProperty({__proto__:null,RatingStars:t,__namedExportsOrder:n,default:r},Symbol.toStringTag,{value:"Module"}));export{e as R};
