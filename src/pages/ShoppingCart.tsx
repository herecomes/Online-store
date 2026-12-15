import { useGetAllProductsQuery } from "../services/productsApi";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { changeQty, removeCart } from '../store/slices/cartSlice';

const ShoppingCart = () => {
    const dispatch = useAppDispatch();
    const cartSlice = useAppSelector((state) => state.cartSlice.products);
    const { data, isLoading, error } = useGetAllProductsQuery();
    if (isLoading) {
        return <div className="text-center p-8">Loading products...</div>;
    }
    if (error) {
        return <div className="text-center p-8 text-red-500">Failed to load products.</div>;
    }
    const cartProd = cartSlice.map((p) => {
        const info = data?.products.find((pr) => pr.id === p.id);
        const qty = p.qty;
        return { info, qty }
    });
    return (
        <>
            <div className="flex flex-wrap">
                <div className="w-2/3">
                    {
                        cartProd.map(pr => {
                            return (
                                <div className="w-full flex flex-row items-center">
                                    <img src={pr.info?.thumbnail} alt="" />
                                    <div className="info">
                                        <h2>Name: {pr.info?.title}</h2>
                                        <p>Price: {pr.info?.price}</p>
                                        <p>QTY: <input type="text" key={pr.info?.id+"_qty"} onChange={
                                            (e) => {
                                                dispatch(
                                                    changeQty({ qty: Number(e.currentTarget.value), info: pr.info?.id })
                                                )
                                            }} value={(pr.qty).toString()} /></p>
                                        <button key={'remove-to-cart_'+pr.info?.id} onClick={() => {
                                                            dispatch(removeCart({
                                                                id: pr.info?.id
                                                                }))
                                                            }}>Remove from cart</button>
                                    </div>

                                </div>
                            )
                        })
                    }
                </div>
                <div className="w-1/3">
                    Payment
                </div>
            </div>
        </>
    )
}

export default ShoppingCart;