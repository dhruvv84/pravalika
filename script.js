const catalog = [ 
    {id:1, name:'Product1', price:20}, 
    {id:2, name:'Product2', price:30}, 
    {id:3, name:'Product3', price:25}, 
    ]; 
    //Function to load the catalog 
    function load Catalog() { 
    Const catalogContainer=document.getElementById('content'); 
    catalogContainer.innerHTML = '<h2>Catalog</h2>'; 
    catalog.forEach(product => { 
    constproductCard=document.createElement('div'); 
    productCard.classList.add('product-card'); 
    productCard.innerHTML = ` 
    <h3>${product.name}</h3> 
    <p>$${product.price}</p>
    <buttononclick="addToCart(${product.id})">AddtoCart</button> 
    `; 
    catalogContainer.appendChild(productCard); 
    }); 
    } 
    //Function to add a product to the cart function 
    add To Cart (productId) { 
    //Implement cart functionality here 
    console.log(`Product ${productId} added to cart`); 
    } 
    // Initial load loadCatalog(); 