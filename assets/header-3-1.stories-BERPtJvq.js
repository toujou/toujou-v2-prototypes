const a={title:"COMPONENTS/Header/Header Three To One",parameters:{layout:"fullscreen"},argTypes:{headerSize:{table:{category:"Hero Media settings",defaultValue:{summary:"default"}},name:"Header size",description:"Choose header size",options:["default","alpha","beta","gamma","delta","epsilon","omega"],control:{type:"radio"},required:!0},headerAlignment:{table:{category:"Hero Media settings",defaultValue:{summary:"default"}},name:"Header alignment",description:"Choose header alignment",options:["default","center","right","left"],control:{type:"radio"},required:!0}}},i=o=>`
        <header class="header" image-height="3-1">
            <a href="#" class="hero-media" headline-alignment="${o.headerAlignment}">
                <img src="https://picsum.photos/1200/1200" alt="beautiful image" class="hero-media__media">
                <div class="hero-media__content">
                    <h3 class="hero-media__title font--${o.headerSize}">Hero Media</h3>
                </div>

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
            </a>
        </header>
    `,e=i.bind({});e.args={headerSize:"default",headerAlignment:"default"};const t=["HeaderThreeToOne"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`(args: HeaderThreeToOneStoryProps) => {
    return \`
        <header class="header" image-height="3-1">
            <a href="#" class="hero-media" headline-alignment="\${args.headerAlignment}">
                <img src="https://picsum.photos/1200/1200" alt="beautiful image" class="hero-media__media">
                <div class="hero-media__content">
                    <h3 class="hero-media__title font--\${args.headerSize}">Hero Media</h3>
                </div>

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
            </a>
        </header>
    \`
}`,...e.parameters?.docs?.source}}};const n=Object.freeze(Object.defineProperty({__proto__:null,HeaderThreeToOne:e,__namedExportsOrder:t,default:a},Symbol.toStringTag,{value:"Module"}));export{n as H};
