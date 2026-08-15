import Button from "@mui/material/Button";
import { Card } from "../../../components/Cards/Card";
import { useEffect, useState } from "react";
import { products } from "../../../services/app";

function Like() {
  const [apiData, setApiData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    products().then((result) => {
      setApiData(result);
      setLoading(false);
    });
  }, []);

  if (loading) return <p>Yuklanmoqda...</p>;

  return (
    <>
      <div className="Wishlist">
        <div className="container_1200 px-4 sm:px-5">
          <div className="mt-[90px] sm:mt-[110px] lg:mt-[140px] pb-12 sm:pb-16 lg:pb-20">
            {/* Заголовок + кнопка: на мобиле в столбик, кнопка на всю ширину */}
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 sm:gap-0">
              <h1 className="text-lg sm:text-[22px]">Wishlist (4)</h1>
              <Button variant="outlined" className="w-full sm:w-auto">
                Move All To Bag
              </Button>
            </div>

            {/* Сетка карточек: 2 колонки на мобиле, 3 на планшете, 4 на десктопе */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mt-8 sm:mt-15">
              {apiData.slice(0, 4).map((item) => (
                <Card
                  key={item.id}
                  img={`https://ecommercev01.pythonanywhere.com${item.pictures[0]}`}
                  title={item.title}
                  sale={item.price}
                  sell={item.discount_price}
                  discount={item.discount_percent}
                  see={item.review_quantity}
                />
              ))}
            </div>

            <div>
              {/* Just For You: заголовок + See All тоже адаптивны */}
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 sm:gap-0 mt-12 sm:mt-16 lg:mt-20">
                <div className="flex gap-3 items-center">
                  <div className="py-4 px-2 bg-red-700 w-3 h-5"></div>
                  <h5 className="text-xl sm:text-2xl">Just For You</h5>
                </div>

                <Button
                  variant="outlined"
                  className="w-full sm:w-[140px]"
                  sx={{ height: "45px" }}
                >
                  See All
                </Button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mt-8 sm:mt-15">
                {apiData.slice(4, 8).map((item) => (
                  <Card
                    key={item.id}
                    img={`https://ecommercev01.pythonanywhere.com${item.pictures[0]}`}
                    title={item.title}
                    sale={item.price}
                    sell={item.discount_price}
                    discount={item.discount_percent}
                    see={item.review_quantity}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Like;