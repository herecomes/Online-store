import { useGetProductsQuery } from '../services/productsApi';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { changeLimit, changeOrder, changeSortBy, changePage } from '../store/slices/queries';
import { addCart, changeQty, removeCart } from '../store/slices/cartSlice';

const ProductCatalog = () => {
  
  const limitSlice = useAppSelector((state) => state.queries.limit);
  const skipSlice = useAppSelector((state) => state.queries.skip);
  const sortBySlice = useAppSelector((state) => state.queries.sortBy);
  const orderSlice = useAppSelector((state) => state.queries.order);
  const searchSlice = useAppSelector((state) => state.queries.search);
  const pageSlice = useAppSelector((state) => state.queries.page);
  const cartSlice = useAppSelector((state) => state.cartSlice.products);

  const dispatch = useAppDispatch();

  const { data, isLoading, error } = useGetProductsQuery({ skip: skipSlice, limit: limitSlice, sortBy: sortBySlice, order: orderSlice, search: searchSlice});


  if (isLoading) {
    return <div className="text-center p-8">Loading products...</div>;
  }

  if (error) {
    return <div className="text-center p-8 text-red-500">Failed to load products.</div>;
  }

  const overalProducts = data?.total ? data?.total : 0;
  const totalPages = Math.ceil(overalProducts / limitSlice);
  
  let qtyHolder = {qty: 0, id: 0};

  const qtyChanger = (qty: number, id: number) => {
    console.log({qty,id})
    return qtyHolder = {qty,id};
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Product Catalog</h1>
      <select name="pageLimit" id="pageLimit" onChange={(e) => { dispatch(changeLimit(Number(e.target.value))); dispatch(changePage(1)); }}>
        <option value="21" selected>21</option>
        <option value="24">24</option>
        <option value="27">27</option>
        <option value="30">30</option>
      </select>
      <select name="sort" id="sort" onChange={(e) => dispatch(changeSortBy((e.target.value)))}>
        <option value="id" selected>id</option>
        <option value="title">title</option>
        <option value="price">price</option>
      </select>
      <button onClick={() => orderSlice === "asc" ? dispatch(changeOrder("desc")) : dispatch(changeOrder("asc"))}>Order by: <span>{orderSlice}</span></button>
      <div className="pagination">
        <nav aria-label="Product pages">
          {
            Array.from({ length: totalPages }, (_, index) => {
              const page = index + 1;
              return (
                <button onClick={() => dispatch(changePage(page))} key={"page" + page} className={`px-3 py-2 rounded-md text-sm font-medium ${pageSlice === page ? 'active' : ''}`}>{page}</button>);
            })
          }
        </nav>
      </div>
      <div className="grid grid-cols-4 md:grid-cols-3 gap-6">
        {data?.products.map((product) => {
          const cartId = cartSlice.find((cartItem) => cartItem.id === product.id);
          return(
            <div key={product.id} className="border p-4 rounded-lg shadow-sm">
              <span>stock: {product.stock}</span>
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-48 object-cover mb-4 rounded"
              />
              <h2 className="font-semibold text-lg">{product.title}</h2>
              <p className="text-green-600 font-bold">${product.price}</p>
              {product.id === cartId?.id ? (
                <div className="product-actions">
                  <input type="text" value={cartId.qty} key={'qty_in_cart_'+product.id} onChange={(e) => {dispatch(changeQty({info: product.id, qty: Number(e.currentTarget.value) > product.stock ? product.stock : Number(e.currentTarget.value)}))}} />
                  <button key={'remove-to-cart_'+product.id} onClick={() => {
                    dispatch(removeCart({
                        id: product.id
                      }))
                    }}>Remove from cart</button>
                </div>
              ) : (
                <div className="product-actions">
                  <input type="text" placeholder='qty' key={'qty_'+product.id} onChange={(e) => {qtyChanger(Number(e.currentTarget.value),product.id)}} />
                  <button key={'add-to-cart_'+product.id} onClick={() => {
                    dispatch(addCart({
                        id: product.id,
                        qty: qtyHolder.qty === 0 ? 1 : qtyHolder.qty > product.stock ? product.stock : qtyHolder.qty,
                        stock: product.stock
                      }))
                    }}>Add to cart</button>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  );
};

export default ProductCatalog;