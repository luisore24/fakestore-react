import axios from "axios"
import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"

const PokemonDetail = () => {

    const { id } = useParams()
    const [product, setProduct] = useState(null)

    console.log(id)

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await axios.get(`https://fakestoreapi.com/products/${id}`)
                console.log(response?.data)
                setProduct(response?.data)
            }
            catch (err) {
                console.log(err)
            }
        }

        fetchProduct()
    }, [])

    const maxStar = 5;

    const countStar = product?.rating?.rate / 1;

    const stars = [];

    for (let i = 1; i <= maxStar; i++) {
        if (i <= countStar) {
            stars.push(<span className="text-[#FFD700]" key={i}>&#9733;</span>)
        }
        else {
            stars.push(<span className="text-gray-300" key={i}>&#9733;</span>)
        }

    }

    return (
        <>
            <div className="flex flex-col justify-center items-center h-screen">



                <div className="rounded-lg bg-white shadow-lg p-5 justify-center items-center gap-5 px-10 py-10">

                    <div className="flex flex-row">
                        <div className="">
                            <img
                                src={product?.image}
                                alt="Product"
                                className="w-80 h-80 object-contain"
                            />
                        </div>
                        <div className="p-10 text-right flex flex-col max-w-200" >

                            <div>
                                <p className="text-2xl">{`${product?.title}`}</p>
                                <p className="my-5 text-[#808080] text-xl">{`${product?.category}`}</p>
                                <p>{`${product?.description}`}</p>
                            </div>



                            <div className="mt-20">
                                <span className="text-2xl text-[#20B2AA]">{`Price: $. ${product?.price}`} </span>

                            </div>

                            <div className="text-3xl">
                                {stars}
                            </div>

                        </div>



                    </div>

                    {/* <span className="text-gray-300">{`#${product?.id}`}</span> */}
                </div>


                <div className="mt-15 ml-250">
                    <div className="w-full flex justify-start items-start gap-5">
                        <Link to="/product" className="bg-red-600 hover:bg-red-800 hover:scale-105 text-white px-6 py-2 rounded-full cursor-pointer transition duration-300">
                            Volver
                        </Link>
                    </div>
                </div>



            </div>


        </>
    )
}

export default PokemonDetail