let products=[];
function fetchData(){
    fetch("https://dummyjson.com/products")
    .then((res)=>{
        return res.json();
    })
    .then((val)=>{
        // console.log(val.products)
        products=val.products;
        console.log(products);
        localStorage.setItem("products",JSON.stringify(products));
        fetchProduct(products);
    });
}

//fetch product //

    function fetchProduct(product){
        let output="";
        product.map((v)=>{
            output +=`
            <div class="container">
            <div id="container">

            <div class="wrapper">
            <img src="${v.images[0]}" />
            </div>

            <h2><i> ${v.title} </i> </h2>
            <div style="display: flex; align-items: center; gap: 15px;">
            <h3><b> 🏷️Price: &#8377${ v.price}  </b></h3>
             <button onclick="viewMore(${v.id})">View more</button>
             </div>
             
            <h4><b> Discount %: ${v.discountPercentage} </b></h4>
            <h1>  Ratings : ${v.rating}  ⭐ </h1>

           </div>
           </div>
            
           `;
            
        });
        document.getElementById("containerBox").innerHTML=output;
    }


  // search product//
document
.getElementById("searchProduct")
.addEventListener("input",function searchItem(e){
    let searchTerm=e.target.value.toLowerCase();
    console.log(searchTerm);

    let filteredProduct=products.filter((val)=>{
        return(
            val.title.toLowerCase().includes(searchTerm)   ||
            val.category.toLowerCase().includes(searchTerm)
        );
    });
    fetchProduct(filteredProduct);
    });


    //view more section //

    function viewMore(productId) {
    console.log(productId);
    localStorage.setItem("productId", productId);
    window.location.href = "viewmore.html";
}


fetchData();