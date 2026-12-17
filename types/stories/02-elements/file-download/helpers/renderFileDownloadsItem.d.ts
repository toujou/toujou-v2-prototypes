type ElementDesign = 'default' | 'primary' | 'secondary' | 'inverted';
type itemType = 'list' | 'grid';
export interface FileDownloadsItem {
    id: number;
    elementDesign: ElementDesign;
    title: string;
    description?: string;
    extension: string;
    size: string;
    href: string;
    thumbnail?: string;
}
export declare const renderFileDownloadsItem: (item: FileDownloadsItem, itemType: itemType) => string;
export {};
