export const assetUrl = (path) =>
    `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const openInNewTab = {
    target: '_blank',
    rel: 'noreferrer',
};
