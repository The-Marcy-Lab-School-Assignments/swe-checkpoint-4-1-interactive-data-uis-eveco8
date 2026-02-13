export const renderProducts = (products) => {

   // console.log(products) the products array that holds the objects with each product info

    const productList = document.querySelector('#products-list');
    productList.innerHTML = ''

    const productCount = document.querySelector('#product-count');
    productCount.textContent = products.length;

        products.forEach((product) => {

            const li = document.createElement('li')
            li.dataset.productId = product.id; //saving data to the dataset of the element
            

            const img = document.createElement('img');
            img.src = product.thumbnail
            img.alt = product.title

            const h3 = document.createElement('h3');
            h3.textContent = product.title

            const price = document.createElement('p')
            price.textContent = product.price

            li.append(img, h3, price);
            productList.append(li);
            
        })

};


export const renderProductDetails = (product) => {

};
