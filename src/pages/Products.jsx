import axios from "axios"
import { useEffect, useState } from "react"
import ProductCard from "../components/ProductCard"

const Products = () => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(false)
    const [search, setSearch] = useState("")

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true)
                const response = await axios.get("https://fakestoreapi.com/products")
                console.log(response.data)
                setProducts(response.data)
            }
            catch (err) {
                console.log(err)
            }
            finally {
                setLoading(false)
            }
        }
        fetchProducts()
    }, [])

    useEffect(() => {
        console.log(search)
    }, [search])

    const filteredProducts = products?.filter(prod => prod.title.toLowerCase().includes(search.toLowerCase()))

    return (
        <>
            <div className="mt-40 px-10 max-w-5xl flex justify-center items-center mx-auto">
                <input
                    // value={search}
                    type="text"
                    placeholder="Buscar Producto"
                    className="w-full rounded-lg border-2 border-gray-400 px-6 py-3 text-gray-700"
                    onChange={(event) => setSearch(event.target.value)}
                />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3  h-screen gap-5 pt-5 px-10 max-w-5xl items-center justify-center align-middle mx-auto">
                {
                    loading ?
                        <div className="flex text-center justify-center items-center text-5xl text-red-600 col-span-2 md:col-span-4 animate-bounce">
                            <div>
                                CARGANDO PRODCUTOS...
                            </div>
                        </div>
                        :
                        filteredProducts?.map((prod, index) => {
                            return (
                                <ProductCard product={prod} key={prod.id} />
                            )
                        })
                }

            </div>
        </>
    )
}
export default Products