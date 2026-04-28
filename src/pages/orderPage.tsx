import { useSelector } from "react-redux";
import { MODE } from "../shared/utils/interfaces";
import { selectThemeMode } from "../shared/slices/orderSlice";
import Header from "../components/Header";
import Table from "../components/Table";
import Filters from "../components/Filters";

const OrderPage = () => {
  const themeMode = useSelector(selectThemeMode);
  const isLight = themeMode === MODE.LIGHT;

  return (
    <div
      className={`flex min-h-screen flex-col gap-16 pb-10 ${isLight ? "bg-primary text-secondary" : "bg-secondary text-primary"}`}
    >
      <Header />
      <Filters />
      <Table />
    </div>
  );
};

export default OrderPage;
