import AddToCart from "@/components/AddToCart"


async function getProduct(id) {
    const response = await fetch(`https://fakestoreapi.com/products/${id}`)
    return response.json()
}

const ProductDetails = async ({ params }) => {

    const { id } = await params // Destructuring because params is an object / await to consume params Promise
    
    const product = await getProduct(id)
    return (
        <div className="p-10">
           <img className="h60" src={product.image} alt="" />
           <h1 className="text-2xl font-bold">{product.title}</h1>
           <p>{product.description}</p>
           <p className="text-green-600 font-bold">${product.price}</p>
           <AddToCart />
        </div>
    )
}


export default ProductDetails