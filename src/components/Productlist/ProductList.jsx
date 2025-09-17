

export default function ProductList () {

    const productList = [
        {id: 1, name: "Laptop", price: 1000},
        {id: 2, name: "Phone", price: 500},
    ]


    return (
        <div>
            {productList.map((product) => <li>{product.name} - price: {product.price}</li>)}
        </div>
    )

}