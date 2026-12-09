import { Meta } from '@storybook/web-components-vite';
import { fileDownloadsItems } from './helpers/fileDownloadsItems';
import { renderFileDownloadsElement } from './helpers/renderFileDownloadsElement';

export default {
    title: 'COMPONENTS/File Downloads',
} satisfies Meta;

const Template = () => renderFileDownloadsElement(fileDownloadsItems, 'list');

export const FileDownloadsAsList = Template.bind({});
