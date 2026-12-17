function a(){const o=window.matchMedia("(prefers-reduced-motion: reduce)").matches;document.querySelectorAll('video[data-is-autoplay="1"]').forEach(t=>{o?t.setAttribute("controls",""):(t.setAttribute("autoplay",""),t.play().then(()=>{}))})}document.readyState!=="loading"?setTimeout(()=>{a()}):document.addEventListener("DOMContentLoaded",()=>{a()});const r={title:"COMPONENTS/Media/Video Autoplay",argTypes:{autoplay:{table:{category:"Video settings"},name:"Video autoplay",description:"Choose autoplay setting for the video element",control:{type:"boolean"},required:!0}}},n=o=>`
        <video
            playsinline
            poster
            loop
            class="video"
            controls
            ${o.autoplay?'data-is-autoplay="1"':""}
            ${o.autoplay?"muted":""}
            src="https://archive.org/download/BigBuckBunny_328/BigBuckBunny_512kb.mp4"
        ></video>
`,e=n.bind({});e.args={autoplay:!0};const i=["VideoAutoplay"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`(args: VideoAutoplayProps) => {
    return \`
        <video
            playsinline
            poster
            loop
            class="video"
            controls
            \${args.autoplay ? 'data-is-autoplay="1"' : ''}
            \${args.autoplay ? 'muted' : ''}
            src="https://archive.org/download/BigBuckBunny_328/BigBuckBunny_512kb.mp4"
        ></video>
\`;
}`,...e.parameters?.docs?.source}}};export{e as VideoAutoplay,i as __namedExportsOrder,r as default};
