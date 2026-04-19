import Card from "@/components/productsCard/Card";


const getProducts = async() => {
    const res = await fetch("http://localhost:5000/products", { cache : "force-cache"});
    return res.json();
}

const ProductsPage = async() => {

    const products = await getProducts();
    // console.log('All products', products);
    
    return (
        <div className="mx-auto max-w-[80%]">
            <h2 className="my-4 text-white text-4xl font-bold">All Products : {products.length}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 my-10">
                {
                    products.map((product) => <Card key={product.id} product={product}></Card>)
                }
            </div>
        </div>
    );
};

export default ProductsPage;