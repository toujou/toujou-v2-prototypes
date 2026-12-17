import{u as n,j as e}from"./index-CRPybKER.js";import{M as t}from"./blocks-DcwY6Dte.js";import{P as o}from"./portfolio-gallery.stories-BG96Z3w9.js";import"./iframe-B85Ak9Zo.js";import"./preload-helper-PPVm8Dsz.js";import"./photoswipe-lightbox-creator-BKHHoylo.js";function l(s){const i={code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",ul:"ul",...n(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(t,{of:o,name:"Docs"}),`
`,e.jsx(i.h1,{id:"portfolio-gallery",children:"Portfolio gallery"}),`
`,e.jsxs(i.ul,{children:[`
`,e.jsx(i.li,{children:'The portfolio gallery render a slider on mobile and an "image grid" on desktop devices.'}),`
`,e.jsx(i.li,{children:'On mobile it shows a "counter" element'}),`
`,e.jsx(i.li,{children:"On desktop the button is shown only if the maximum number of images is achieved"}),`
`]}),`
`,e.jsx(i.h2,{id:"markup-example",children:"Markup example"}),`
`,e.jsx(i.pre,{children:e.jsx(i.code,{className:"language-html",children:`<toujou-portfolio-gallery class="portfolio-gallery" id="test-portfolio" number-of-items="2" lightbox-parent-id="123">
    <toujou-slider
        slot="slider"
        class="slider"
        show-count
        aria-label="Toujou slider example"
        element-design="default"
        slider-fullwidth
        slides-to-show="1"
        slider-gap="var(--slider-slides-gap)"
        slider-aspect-ratio="0.5625"
        slider-type="slider"
        arrow-first-aria-label="Go to first slide"
        arrow-last-aria-label="Go to last slide"
        arrow-prev-aria-label="Go to previous slide"
        arrow-next-aria-label="Go to next slide"
    >
        <div class="splide slider__slider">
            <div class="splide__track slider__track">
                <ul class="splide__list slider__list">
                    <li class="splide__slide slider-slide">
                        <a href="https://picsum.photos/1600/900"
                            data-pswp-width="1600"
                            data-pswp-height="900"
                            target="_blank"
                            class="slider__item portfolio-gallery__link"
                            title="This is a beautiful caption"
                            lightbox-item-id="1"
                        >
                            <toujou-single-media class="single-media" slot="slider-item">
                                <img class="single-media__image" src="https://picsum.photos/1600/900" alt="Nice image">
                            </toujou-single-media>
                        </a>
                    </li>
                    <li class="splide__slide slider-slide">
                        <a href="https://picsum.photos/1600/901"
                            data-pswp-width="1600"
                            data-pswp-height="901"
                            target="_blank"
                            class="slider__item portfolio-gallery__link"
                            title="This is another interesting caption"
                            lightbox-item-id="2"
                        >
                            <toujou-single-media class="single-media" slot="slider-item">
                                <img class="single-media__image" src="https://picsum.photos/1600/901" alt="Nice image">
                            </toujou-single-media>
                        </a>
                    </li>
                </ul>
            </div>
        </div>

        <toujou-slider-count class="slider-count">
            <span class="slider-count__current"></span>
            <span class="slider-count__separator">of</span>
            <span class="slider-count__total"></span>
        </toujou-slider-count>
    </toujou-slider>
    <button class="button portfolio-gallery__button" button-variant="primary" button-size="normal" button-type="default" slot="button">
        <toujou-icon class="icon" icon-color="background" icon-size="normal" icon-name="image-collection"></toujou-icon>
        <span class="portfolio-gallery__button-text">See all</span>
    </button>
</toujou-portfolio-gallery>
`})}),`
`,e.jsx(i.h2,{id:"the-slots",children:"The slots"}),`
`,e.jsxs(i.h3,{id:"slider-slot-required",children:["slider slot ",e.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,e.jsxs(i.p,{children:["The slider element must have the ",e.jsx(i.code,{children:'slot="slider"'})," attribute"]}),`
`,e.jsxs(i.h3,{id:"button-slot-required",children:["button slot ",e.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,e.jsxs(i.p,{children:["The button element must have the ",e.jsx(i.code,{children:'slot="button"'})," attribute"]}),`
`,e.jsx(i.h2,{id:"attributes",children:"Attributes"}),`
`,e.jsx(i.h3,{id:"lightbox-parent-id",children:"lightbox-parent-id"}),`
`,e.jsx(i.p,{children:"For the portflio-gallery lightbox to work:"}),`
`,e.jsxs(i.ul,{children:[`
`,e.jsxs(i.li,{children:[e.jsx(i.code,{children:"<portfolio-gallery>"})," element  needs to have the ",e.jsx(i.code,{children:"lightbox-parent-id"})]}),`
`,e.jsxs(i.li,{children:["All ",e.jsx(i.code,{children:"portfolio-gallery__link"})," elements must have the ",e.jsx(i.code,{children:"lightbox-item-id"})," attribute"]}),`
`]}),`
`,e.jsxs(i.h3,{id:"number-of-items-required",children:["number-of-items ",e.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,e.jsxs(i.p,{children:["The ",e.jsx(i.code,{children:"number-of-items"})," attribute on the portfolio element defines how many images we will show on desktop devices and should reflect the number of images on the slider."]}),`
`,e.jsxs(i.p,{children:["Valid values are ",e.jsx(i.code,{children:"1"}),", ",e.jsx(i.code,{children:"2"}),", ",e.jsx(i.code,{children:"3"}),", ",e.jsx(i.code,{children:"4"}),", ",e.jsx(i.code,{children:"5"})," and ",e.jsx(i.code,{children:"max"}),". ",e.jsx(i.code,{children:"max"})," should be added when the number of images is greater than 5"]}),`
`,e.jsxs(i.h3,{id:"slider-type-required",children:["slider-type ",e.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,e.jsxs(i.p,{children:["The slider element inside the portfolio element must have the ",e.jsx(i.code,{children:'slider-type="slider"'})," attribute"]}),`
`,e.jsxs(i.h3,{id:"is-header-required",children:["is-header ",e.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,e.jsxs(i.p,{children:["The ",e.jsx(i.code,{children:"is-header"})," attribute must be added to the portfolio gallery element when it is displayed inside the header section of the page."]})]})}function p(s={}){const{wrapper:i}={...n(),...s.components};return i?e.jsx(i,{...s,children:e.jsx(l,{...s})}):l(s)}export{p as default};
