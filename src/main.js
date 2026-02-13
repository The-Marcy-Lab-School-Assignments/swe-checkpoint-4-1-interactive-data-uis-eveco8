import { getProducts } from './fetch-helpers.js'
import { renderProducts } from './dom-helpers.js'

getProducts()
.then((products) => { //the object I returned in getProducts ({ data: data.products, error: null })
    //console.log(products) its the object holding the products property 
    renderProducts(products.data) //gets the products property 
})



