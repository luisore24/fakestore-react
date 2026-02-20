import { Link } from "react-router-dom"

const ProductCard = ({ product }) => {
    return (
        <Link
            to={`/product/${product.id}`}
        >
            <div className="rounded-xl bg-white shadow-lg p-5 flex flex-col justify-center items-center gap-2 px-10">

                <span className="uppercase font-semibold">{product.category}</span>

                <img
                    src={product.image}
                    alt="Product"
                    className="w-30 h-30 object-contain"
                />
                <span className="font-bold ">{`S/ ${product.price}`}</span>
                <h2 className="font-semibold text-center" >{product.title}</h2>
                <button

                    style={{
                        backgroundColor: "gray"
                    }}

                    className="hover:scale-105 text-white px-6 py-2 rounded-full cursor-pointer transition duration-300 uppercase"
                >
                    Ver más
                </button>
            </div>
        </Link>
    )
}

export default ProductCard