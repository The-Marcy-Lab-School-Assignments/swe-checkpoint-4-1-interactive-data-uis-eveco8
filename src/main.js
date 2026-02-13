import { getProducts, getProductById, searchProducts } from './fetch-helpers.js'
import { renderProducts, renderProductDetails } from './dom-helpers.js'

getProducts()
.then((products) => { //the object I returned in getProducts ({ data: data.products, error: null })
    //console.log(products) its the object holding the products property 
    renderProducts(products.data) //gets the products property 
})

const productsList = document.querySelector('#products-list')
//console.log(productsList)
productsList.addEventListener('click', (event) => {
    const li = event.target.closest('li');
        if (!li) return;

    getProductById(li.dataset.productId) 
    .then((product) => {
        if(product === null) {
            console.log('Failed to load product details.');
            return;
        }
    renderProductDetails(product);
    });
});

const searchForm = document.querySelector('#search-form')
searchForm.addEventListener('submit', async (event) => {
    event.preventDefault();

const query = searchForm.elements.query.value // reads the value from inputs inside a form when a form is submitted

const { data, error} = await searchProducts(query) //list of objects that match the query 
//console.log(data)
if (error) {
    renderError(`Failed to find recipes. Try again later. Error: ${error.message}`);
} else if (data.length === 0) {
    renderError('Could not find recipes matching that search term.');
} else {
   //console.log(data) - the array with the object(s) that match the query 
    renderProducts(data);
}
});



