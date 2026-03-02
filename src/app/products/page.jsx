// Next.js Use Server Components as default method to render the UI (SSR)

import Link from "next/link"

async function getProducts() {
    const response = await fetch("https://fakestoreapi.com/products")
    return response.json()
}

// To Consume a Promise based result : then/catch     async/await

const Products = async () => {
    const products = await getProducts()
    return (
        <div className="grid grid-cols-3 gap-6 p-10">
            {
                products.map(product => (
                    <div className="border p-4 rounded" key={product.id}>
                        <img className="h-40 mx-auto" src={product.image} alt={product.title} />
                        <h2 className="text-lg font-bold">{product.title}</h2>

                        <Link href={`/products/${product.id}`}>
                            <button className="mt-2 bg-black text-white px-3 py-1 rounded">
                                View Details
                            </button>
                        </Link>
                    </div>
                ))
            }
        </div>
    )
}


// This logic runs on the server
// No useEffect
// Faster & SEO friendly


export default Products