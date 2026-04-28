import { useMemo } from "react";
import { useSelector } from "react-redux";
import {
  selectDateFilter,
  selectOrders,
  selectSearchFilter,
  selectStatusFilter,
  selectThemeMode,
} from "../shared/slices/orderSlice";
import { DATE, MODE, STATUS, type Order } from "../shared/utils/interfaces";

const Table = () => {
  const orders = useSelector(selectOrders);
  const searchFilter = useSelector(selectSearchFilter);
  const statusFilter = useSelector(selectStatusFilter);
  const dateFilter = useSelector(selectDateFilter);
  const themeMode = useSelector(selectThemeMode);
  const isLight = themeMode === MODE.LIGHT;

  const displayedOrders = useMemo(() => {
    let filteredOrders = [...orders];

    if (
      statusFilter &&
      statusFilter.toLowerCase() !== STATUS.ALL.toLowerCase()
    ) {
      filteredOrders = filteredOrders.filter(
        (order) => order.status.toLowerCase() === statusFilter.toLowerCase(),
      );
    } else if (statusFilter.toLowerCase() === STATUS.ALL.toLowerCase()) {
      filteredOrders = [...orders];
    }

    const createdAt = (order: Order) => new Date(order.createdAt).getTime();
    filteredOrders.sort((order1: Order, order2: Order) =>
      dateFilter === DATE.OLDEST
        ? createdAt(order1) - createdAt(order2)
        : createdAt(order2) - createdAt(order1),
    );

    const trimmedSearch = searchFilter.trim();
    if (trimmedSearch !== "") {
      const isNumericSearch = /^\d+$/.test(trimmedSearch);
      if (isNumericSearch) {
        filteredOrders = filteredOrders.filter((order) =>
          String(order.id).includes(trimmedSearch),
        );
      } else {
        filteredOrders = filteredOrders.filter((order) =>
          order.customerName
            .toLowerCase()
            .includes(trimmedSearch.toLowerCase()),
        );
      }
    }

    return filteredOrders;
  }, [orders, searchFilter, statusFilter, dateFilter]);

  return (
    <div
      className={`mx-auto w-[80%] max-w-full min-w-0 rounded-2xl border bg-white/10 ${isLight ? "border-secondary/20" : "border-primary/20"}`}
    >
      <div className="overflow-x-auto overscroll-x-contain">
        <table className="w-full min-w-xl border-collapse text-base [&_th]:px-4 [&_th]:py-5 [&_td]:px-4 [&_td]:py-4 [&_th]:font-bold">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer Name</th>
              <th>Order Status</th>
              <th>Order Items</th>
              <th>Created At</th>
            </tr>
          </thead>
          <tbody className="text-center">
            {displayedOrders.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className={`text-center text-sm md:text-base ${isLight ? "text-secondary bg-secondary/10" : "text-primary bg-primary/10"}`}
                >
                  No orders found
                </td>
              </tr>
            ) : (
              displayedOrders.map((order: Order) => (
                <tr
                  key={order.id}
                  className={
                    isLight
                      ? "odd:bg-secondary/10 even:bg-secondary/5 hover:bg-secondary/20"
                      : "odd:bg-primary/15 even:bg-primary/10 hover:bg-primary/20"
                  }
                >
                  <td>{order?.id}</td>
                  <td className="font-medium">{order?.customerName}</td>
                  <td>{order?.status}</td>
                  <td>{order?.items?.join(", ")}</td>
                  <td>{new Date(order?.createdAt).toLocaleDateString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
