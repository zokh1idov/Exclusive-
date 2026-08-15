// export const products = [
//   {
//     id: 0,
//     img: "../../public/FlashSale-img/card-1.png",

//     title: "HAVIT HV-G92 Gamepad",
//     sale: 120,
//     sell: 16000,
//     discount: 40,
//     see: 88,
//   },
//   {
//     id: 1,
//     img: "../../public/FlashSale-img/card-2.png",

//     title: "HAVIT HV-G92 Gamepad",
//     sale: 620,
//     sell: 760,
//     discount: 60,
//     see: 80,
//   },
//   {
//     id: 2,
//     img: "../../public/FlashSale-img/card-3.png",
//     title: "AK-900 Wired Keyboard",
//     sale: 696,
//     sell: 760,
//     discount: 10,
//     see: 89,
//   },
//   {
//     id: 3,
//     img: "../../public/FlashSale-img/card-4.png",

//     title: "HAVIT HV-G92 Gamepad",
//     sale: 820,
//     sell: 960,
//     discount: 50,
//     see: 60,
//   },
// ];

export const HeroManu = [{}];

export const Categoryies = [
  {
    id: 0,
    img: "../../public/Browse-img/Phone.png",
    title: "Phone",
  },
  {
    id: 1,
    img: "../../public/Browse-img/Computers.png",
    title: "Computers",
  },
  {
    id: 2,
    img: "../../public/Browse-img/SmartWatch.png",
    title: "SmartWatch  ",
  },
  {
    id: 3,
    img: "../../public/Browse-img/Camera.png",
    title: "Camera",
  },
  {
    id: 4,
    img: "../../public/Browse-img/HeadPhones.png",
    title: "HeadPhones",
  },
  {
    id: 5,
    img: "../../public/Browse-img/Gaming.png",
    title: "Gaming",
  },
];

export const getCategory = () => {
  const requestOptions = {
    method: "GET",
    redirect: "follow",
  };

  return fetch(
    "https://ecommercev01.pythonanywhere.com/product/categories",
    requestOptions,
  )
    .then((response) => response.json())
    .then((result) => {
      return result;
    })
    .catch((error) => console.error(error));
};

export const products = () => {
  const requestOptions = {
    method: "GET",
    redirect: "follow",
  };

  return fetch(
    "https://ecommercev01.pythonanywhere.com/product/list/",
    requestOptions,
  )
    .then((response) => response.json())
    .then((result) => {
      return result;
    })
    .catch((error) => console.error(error));
};
