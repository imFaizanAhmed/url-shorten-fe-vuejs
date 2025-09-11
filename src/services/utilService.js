export const utilService = ( function() {
    /**
     * @param {string} path The location of the resource. Example: 'files/somefile.csv'
     */
    function getStaticResourceUrl(path) {
        const url = window.location.protocol + '//' + window.location.host + '/static/' + path
        console.log(url)
        return url
    }

    return {
        getStaticResourceUrl: (path) => getStaticResourceUrl(path)
    }
})()