const getAssetURL = (image) => {
    if (!image) {
        console.error('Image path is undefined or empty');
        return '';
    }
    
    try {
        return new URL('../assets/img/' + image, import.meta.url).href;
    } catch (error) {
        console.error('Error creating URL for image:', image, error);
        return '';
    }
}
export default getAssetURL;