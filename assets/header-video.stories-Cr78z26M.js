const t={title:"COMPONENTS/Header/Header Video",parameters:{layout:"fullscreen"},argTypes:{imageHeight:{table:{category:"Header Settings",defaultValue:{summary:"default"}},name:"Header image height",description:"Set the header image height",options:["default","full","half","quarter","3-1"],control:{type:"select"},required:!0}}},r=a=>`
        <header class="header" image-height="${a.imageHeight}">
            <figure class="header__figure">
                <video
                    playsinline
                    poster
                    loop
                    class="video"
                    controls src="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
                ></video>
            </figure>
        </header>
    `,e=r.bind({});e.args={imageHeight:"default"};const o=["HeaderVideo"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`(args: HeaderStoryProps) => {
    return \`
        <header class="header" image-height="\${args.imageHeight}">
            <figure class="header__figure">
                <video
                    playsinline
                    poster
                    loop
                    class="video"
                    controls src="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
                ></video>
            </figure>
        </header>
    \`
}`,...e.parameters?.docs?.source}}};export{e as HeaderVideo,o as __namedExportsOrder,t as default};
