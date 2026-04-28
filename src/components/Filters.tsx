import { useDispatch, useSelector } from "react-redux";
import {
  selectDateFilter,
  selectSearchFilter,
  selectThemeMode,
  setDateFilter,
  setSearchFilter,
  setStatusFilter,
} from "../shared/slices/orderSlice";
import { DATE, MODE, STATUS } from "../shared/utils/interfaces";
import { useState } from "react";

const Filters = () => {
  const dispatch = useDispatch();
  const themeMode = useSelector(selectThemeMode);
  const isLight = themeMode === MODE.LIGHT;
  const [search, setSearch] = useState<string>(
    useSelector(selectSearchFilter) || "",
  );
  const [status, setStatus] = useState<any>(useSelector(setStatusFilter));
  const [date, setDate] = useState<any>(useSelector(selectDateFilter));

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    dispatch(setSearchFilter(e.target.value));
  };
  const updateStatusFilter = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setStatus(e.target.value);
    dispatch(setStatusFilter(e.target.value));
  };

  const updateDateFilter = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setDate(e.target.value);
    dispatch(setDateFilter(e.target.value));
  };

  return (
    <div
      className={`mx-auto w-[80%] max-w-full min-w-0 rounded-2xl border bg-white/10 p-6 ${isLight ? "border-secondary/20" : "border-primary/20"}`}
    >
      <div className="flex flex-col xl:flex-row items-center justify-between gap-4 xl:gap-0 max-w-full">
        <div className="flex flex-col items-start gap-2">
          <label
            htmlFor="customerName"
            className={`text-sm md:text-base text-bold ${isLight ? "text-secondary" : "text-primary"}`}
          >
            SEARCH
          </label>
          <input
            type="text"
            id="customerName"
            placeholder="Search by customer name or order id .."
            value={search}
            onChange={(e) => handleSearch(e)}
            className={`w-full min-w-3xs md:min-w-lg xl:min-w-md text-sm md:text-base rounded-md border ${isLight ? "border-secondary/20 bg-secondary/10 text-secondary" : "border-primary/20 bg-primary/10 text-primary"} p-2`}
          />
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-1">
          <div className="flex flex-col items-start gap-2">
            <label
              htmlFor="status"
              className={`text-sm md:text-base text-bold ${isLight ? "text-secondary" : "text-primary"}`}
            >
              STATUS
            </label>
            <select
              id="status"
              value={status}
              onChange={(e) => updateStatusFilter(e)}
              className={`w-full min-w-3xs md:min-w-3xs xl:min-w-xs text-sm md:text-base cursor-pointer rounded-md border p-2 focus:outline-none ${
                isLight
                  ? "border-secondary/50 bg-white/10 text-secondary"
                  : "border-primary/50 bg-primary/20 text-primary"
              }`}
            >
              {[
                STATUS.ALL,
                STATUS.NEW,
                STATUS.PICKING,
                STATUS.DELIVERING,
                STATUS.DELIVERED,
              ].map((status) => (
                <option
                  key={status}
                  value={status.toLowerCase()}
                  className="text-secondary text-sm md:text-base"
                >
                  {status}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col items-start gap-2">
            <label
              htmlFor="date"
              className={`text-sm md:text-base text-bold ${isLight ? "text-secondary" : "text-primary"}`}
            >
              DATE
            </label>
            <select
              id="date"
              value={date}
              onChange={(e) => updateDateFilter(e)}
              className={`w-full min-w-3xs md:min-w-3xs xl:min-w-xs text-sm md:text-base cursor-pointer rounded-md border p-2 focus:outline-none ${
                isLight
                  ? "border-secondary/50 bg-white/10 text-secondary"
                  : "border-primary/50 bg-primary/20 text-primary"
              }`}
            >
              <option
                value={DATE.LATEST}
                className="text-secondary text-sm md:text-base"
              >
                {DATE.LATEST}
              </option>
              <option
                value={DATE.OLDEST}
                className="text-secondary text-sm md:text-base"
              >
                {DATE.OLDEST}
              </option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Filters;
