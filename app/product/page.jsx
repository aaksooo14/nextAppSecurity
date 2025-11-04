'use client'

import { useEffect, useState } from "react"




const Product = () => {

    const [productData, setProductData] = useState([])

    //get api call
    useEffect(() => {
        const fetchProducts = async () => {
            const response = await fetch('http://localhost:5000/api/products')

            const data = await response.json()

            setProductData(data.products)

        }

        fetchProducts()
    }, [])
    return (
        <>
            <h1>Products</h1>
            <div className="grid grid-cols-3 gap-3">
                {productData?.map((item) => (
                    <div key={item.id} className="border-2 p-5" >
                        <h6>{item.title}</h6>
                        <h4>{item.author}</h4>
                        <h2>{item.price}</h2>
                    </div>
                ))}
            </div>
        </>
    )
}


export default Product;