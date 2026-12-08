import { useGetAllProductsQuery } from "../services/productsApi";
import { useAppSelector } from "../store/hooks";
import { removeCart } from '../store/slices/cartSlice';

const ShoppingCart = () => {
  const cartSlice = useAppSelector((state) => state.cartSlice.products);
  const {data, isLoading, error} = useGetAllProductsQuery();
  if (isLoading) {
    return <div className="text-center p-8">Loading products...</div>;
  }
  if (error) {
    return <div className="text-center p-8 text-red-500">Failed to load products.</div>;
  }
  const cartProd = cartSlice.map((p) => {
    const info = data?.products.find((pr) => pr.id === p.id);
    const qty = p.qty;
    return {info, qty}
  });
  console.log(cartProd);
    return(
        <>
            <div className="grid grid-cols-2">
                <div className="w-2/3">
                    {
                        cartProd.map(pr => {
                            return (
                                <div className="w-full">
                                    <img src={pr.info?.thumbnail} alt="" />
                                    <h2>Name: {pr.info?.title}</h2>
                                    <p>Price: {pr.info?.price}</p>
                                    <p>QTY: {pr.qty}</p>
                                </div>
                            )
                        })
                    }
                </div>
                <div className="w-1/3">
                
                </div>
            </div>
        </>
    )
}

export default ShoppingCart;