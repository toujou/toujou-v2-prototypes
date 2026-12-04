import { Meta } from '@storybook/web-components-vite';

export default {
    title: 'PAGES/LocalBusiness/Local Business With Content',
} satisfies Meta;

const Template = () => {
    return `
       <h1>Local business page - with content</h1>
    `;
};

export const LocalBusinessWithContent = Template.bind({});
