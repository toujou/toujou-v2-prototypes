import { FileDownloadsItem } from './renderFileDownloadsItem';
export type FileDownloadsLayout = 'list' | 'grid';
/**
 * Renders a complete file downloads element with the given items and layout.
 */
export declare const renderFileDownloadsElement: (items: FileDownloadsItem[], layout: FileDownloadsLayout) => string;
