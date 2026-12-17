import { Meta } from '@storybook/web-components-vite';

import '../../../shared/js/utils/photoswipe-lightbox-creator/photoswipe-lightbox-creator'

export default {
    title: 'COMPONENTS/Portfolio With Text',
    parameters: {
        layout: 'fullscreen',
    },
} satisfies Meta;


const Template = () => {
    return `
        <main>
            <toujou-portfolio-with-text class="portfolio-with-text" id="test-portfolio-with-text" number-of-items="max" is-header lightbox-parent-id="1">
                <h1>this is a test</h1>
            </toujou-portfolio-with-text>
        </main>
    `;
};

export const PortfolioWithText = Template.bind({});
