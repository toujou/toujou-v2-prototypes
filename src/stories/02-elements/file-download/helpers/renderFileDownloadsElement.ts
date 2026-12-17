import { FileDownloadsItem, renderFileDownloadsItem } from './renderFileDownloadsItem';

export type FileDownloadsLayout = 'list' | 'grid';

/**
 * Renders a complete file downloads element with the given items and layout.
 */
export const renderFileDownloadsElement = (
    items: FileDownloadsItem[],
    layout: FileDownloadsLayout
): string => {
    return `
        <main>
            <div class="file-downloads" data-file-downloads-layout="${layout}">
                <ul class="file-downloads__list">
                    ${items.map((item) => renderFileDownloadsItem(item, layout)).join('')}
                </ul>
            </div>
        </main>
    `;
};
