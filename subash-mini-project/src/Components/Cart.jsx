function Cart({ Cartitem, isclose,removev }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg w-96 max-h-[80vh] flex flex-col">

        <h1 className="text-2xl font-bold mb-4">Cart</h1>

        {/* Scrollable Items */}
        <div className="flex-1 overflow-y-auto pr-2">
          {Cartitem.length === 0 ? (
            <p>Cart is Empty</p>
          ) : (
            Cartitem.map((item) => (
              <div key={item.id} className="border-b py-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover"
                />
                <h2>{item.name}</h2>
                <p>${item.price}</p>

                <button onClick={()=>removev(item.id)}className="bg-red-500 w-full rounded-lg p-2 text-white">
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        <button
          onClick={isclose}
          className="mt-4 bg-red-500 text-white px-4 py-2 rounded"
        >
          Close
        </button>

      </div>
    </div>
  );
}

export default Cart;