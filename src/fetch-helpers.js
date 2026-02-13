export const fetchData = (url) => {

};

export const getProducts = () => {
    return fetch('https://dummyjson.com/products') 
    .then((response) => {
        if (!response.ok) {
            throw Error(`Fetch failed. ${response.status} ${response.statusText}`);
        }
        return response.json()
    })
    .then((data) => {
        return { data: data.products, error: null }
    })
    .catch((error) => {
        return { error: error, data: null}
    })

};

export const getProductById = (id) => {
    return fetch(`https://dummyjson.com/products/${id}`) 
    .then((response) => {
        if (!response.ok) {
            throw Error(`Fetch failed. ${response.status} ${response.statusText}`);
        }
        return response = response.json()
    })
    .then((data) => {
        return {data: data, error: null }
    })
    .catch((error) => {
        return {error: error, data: null}
    })
};

export const searchProducts = async (query) => {
    try {
        const response = await fetch(`https://dummyjson.com/products/search?q=${query}`)
            if (!response.ok) {
                throw Error(`Fetch failed. ${response.status} ${response.statusText}`);
            }
        const responseData = await response.json()
        //console.log(responseData) //object in json form
            return { data: responseData.products, error: null } 
    }
    catch (error) {
        return { data: null, error: error } 
    }
};

 
