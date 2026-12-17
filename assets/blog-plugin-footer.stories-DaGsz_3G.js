const c={title:"COMPONENTS/Blog Plugin/Footer",parameters:{layout:"fullwidth"}},o=()=>`
        <div class="blog-footer" number-of-columns="2">
            <div class="blog-footer__content">
                <div class="chips-list categories-list">
                    <h3 class="chips-list__title">Categories</h3>
                    <ul class="chips-list__list">
                        <li class="chips-list__item">
                            <a href="#" class="chips-list__link">
                                <toujou-chip class="chip" chip-icon-position="left" chip-bg-color="primary-light" chip-border-radius="round" chip-size="normal" is-clickable>
                                    <toujou-icon class="icon" icon-name="bookmark-filled" icon-size="ms" icon-color="bg"></toujou-icon>
                                    Tutorials
                                </toujou-chip>
                            </a>
                        </li>
                        <li class="chips-list__item">
                            <a href="#" class="chips-list__link">
                                <toujou-chip class="chip" chip-icon-position="left" chip-bg-color="primary-light" chip-border-radius="round" chip-size="normal" is-clickable>
                                    <toujou-icon class="icon" icon-name="bookmark-filled" icon-size="ms" icon-color="bg"></toujou-icon>
                                    TYPO3
                                </toujou-chip>
                            </a>
                        </li>
                        <li class="chips-list__item">
                            <a href="#" class="chips-list__link">
                                <toujou-chip class="chip" chip-icon-position="left" chip-bg-color="primary-light" chip-border-radius="round" chip-size="normal" is-clickable>
                                    <toujou-icon class="icon" icon-name="bookmark-filled" icon-size="ms" icon-color="bg"></toujou-icon>
                                    Content Management
                                </toujou-chip>
                            </a>
                        </li>
                        <li class="chips-list__item">
                            <a href="#" class="chips-list__link">
                                <toujou-chip class="chip" chip-icon-position="left" chip-bg-color="primary-light" chip-border-radius="round" chip-size="normal" is-clickable>
                                    <toujou-icon class="icon" icon-name="bookmark-filled" icon-size="ms" icon-color="bg"></toujou-icon>
                                    Elements
                                </toujou-chip>
                            </a>
                        </li>
                    </ul>
                </div>
                <div class="chips-list tags-list">
                    <h3 class="chips-list__title">Tags</h3>
                    <ul class="chips-list__list">
                        <li class="chips-list__item">
                            <a href="#" class="chips-list__link">
                                <toujou-chip class="chip" chip-icon-position="left" chip-bg-color="primary-light" chip-border-radius="round" chip-size="normal" is-clickable>
                                    <toujou-icon class="icon" icon-name="tag-filled" icon-size="ms" icon-color="bg"></toujou-icon>
                                    Tutorials
                                </toujou-chip>
                            </a>
                        </li>
                        <li class="chips-list__item">
                            <a href="#" class="chips-list__link">
                                <toujou-chip class="chip" chip-icon-position="left" chip-bg-color="primary-light" chip-border-radius="round" chip-size="normal" is-clickable>
                                    <toujou-icon class="icon" icon-name="tag-filled" icon-size="ms" icon-color="bg"></toujou-icon>
                                    TYPO3
                                </toujou-chip>
                            </a>
                        </li>
                        <li class="chips-list__item">
                            <a href="#" class="chips-list__link">
                                <toujou-chip class="chip" chip-icon-position="left" chip-bg-color="primary-light" chip-border-radius="round" chip-size="normal" is-clickable>
                                    <toujou-icon class="icon" icon-name="tag-filled" icon-size="ms" icon-color="bg"></toujou-icon>
                                    Content Management
                                </toujou-chip>
                            </a>
                        </li>
                        <li class="chips-list__item">
                            <a href="#" class="chips-list__link">
                                <toujou-chip class="chip" chip-icon-position="left" chip-bg-color="primary-light" chip-border-radius="round" chip-size="small" is-clickable>
                                    <toujou-icon class="icon" icon-name="tag-filled" icon-size="normal" icon-color="bg"></toujou-icon>
                                    Elements
                                </toujou-chip>
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    `,i=o.bind({}),s=["Footer"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`() => {
    return \`
        <div class="blog-footer" number-of-columns="2">
            <div class="blog-footer__content">
                <div class="chips-list categories-list">
                    <h3 class="chips-list__title">Categories</h3>
                    <ul class="chips-list__list">
                        <li class="chips-list__item">
                            <a href="#" class="chips-list__link">
                                <toujou-chip class="chip" chip-icon-position="left" chip-bg-color="primary-light" chip-border-radius="round" chip-size="normal" is-clickable>
                                    <toujou-icon class="icon" icon-name="bookmark-filled" icon-size="ms" icon-color="bg"></toujou-icon>
                                    Tutorials
                                </toujou-chip>
                            </a>
                        </li>
                        <li class="chips-list__item">
                            <a href="#" class="chips-list__link">
                                <toujou-chip class="chip" chip-icon-position="left" chip-bg-color="primary-light" chip-border-radius="round" chip-size="normal" is-clickable>
                                    <toujou-icon class="icon" icon-name="bookmark-filled" icon-size="ms" icon-color="bg"></toujou-icon>
                                    TYPO3
                                </toujou-chip>
                            </a>
                        </li>
                        <li class="chips-list__item">
                            <a href="#" class="chips-list__link">
                                <toujou-chip class="chip" chip-icon-position="left" chip-bg-color="primary-light" chip-border-radius="round" chip-size="normal" is-clickable>
                                    <toujou-icon class="icon" icon-name="bookmark-filled" icon-size="ms" icon-color="bg"></toujou-icon>
                                    Content Management
                                </toujou-chip>
                            </a>
                        </li>
                        <li class="chips-list__item">
                            <a href="#" class="chips-list__link">
                                <toujou-chip class="chip" chip-icon-position="left" chip-bg-color="primary-light" chip-border-radius="round" chip-size="normal" is-clickable>
                                    <toujou-icon class="icon" icon-name="bookmark-filled" icon-size="ms" icon-color="bg"></toujou-icon>
                                    Elements
                                </toujou-chip>
                            </a>
                        </li>
                    </ul>
                </div>
                <div class="chips-list tags-list">
                    <h3 class="chips-list__title">Tags</h3>
                    <ul class="chips-list__list">
                        <li class="chips-list__item">
                            <a href="#" class="chips-list__link">
                                <toujou-chip class="chip" chip-icon-position="left" chip-bg-color="primary-light" chip-border-radius="round" chip-size="normal" is-clickable>
                                    <toujou-icon class="icon" icon-name="tag-filled" icon-size="ms" icon-color="bg"></toujou-icon>
                                    Tutorials
                                </toujou-chip>
                            </a>
                        </li>
                        <li class="chips-list__item">
                            <a href="#" class="chips-list__link">
                                <toujou-chip class="chip" chip-icon-position="left" chip-bg-color="primary-light" chip-border-radius="round" chip-size="normal" is-clickable>
                                    <toujou-icon class="icon" icon-name="tag-filled" icon-size="ms" icon-color="bg"></toujou-icon>
                                    TYPO3
                                </toujou-chip>
                            </a>
                        </li>
                        <li class="chips-list__item">
                            <a href="#" class="chips-list__link">
                                <toujou-chip class="chip" chip-icon-position="left" chip-bg-color="primary-light" chip-border-radius="round" chip-size="normal" is-clickable>
                                    <toujou-icon class="icon" icon-name="tag-filled" icon-size="ms" icon-color="bg"></toujou-icon>
                                    Content Management
                                </toujou-chip>
                            </a>
                        </li>
                        <li class="chips-list__item">
                            <a href="#" class="chips-list__link">
                                <toujou-chip class="chip" chip-icon-position="left" chip-bg-color="primary-light" chip-border-radius="round" chip-size="small" is-clickable>
                                    <toujou-icon class="icon" icon-name="tag-filled" icon-size="normal" icon-color="bg"></toujou-icon>
                                    Elements
                                </toujou-chip>
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    \`;
}`,...i.parameters?.docs?.source}}};export{i as Footer,s as __namedExportsOrder,c as default};
