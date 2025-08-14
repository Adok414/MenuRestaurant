import React, { useState } from 'react';
import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

const menuItems = [
  { id: 1, name: "Пицца Маргарита", description: "Томат соусы, моцарелла, базелик", price: "2500 ₸", image: "https://cookingitalians.com/wp-content/uploads/2024/11/Margherita-Pizza.jpg", category: "Пиццалар" },
  { id: 2, name: "Шашлык қой етімен", description: "Қой еті, пияз, дәмдеуіштер", price: "3000 ₸", image: "https://cdn.lifehacker.ru/wp-content/uploads/2019/04/Depositphotos_74432563_xl-2015_1556195455-e1556195544193-630x315.jpg", category: "Ыстық тағамдар" },
  { id: 3, name: "Цезарь салаты", description: "Тауық еті, салат жапырағы, пармезан", price: "2200 ₸", image: "https://ferma-m2.ru/images/shop/recipe_image/crop_shutterstock_1505620307.jpg", category: "Салаттар" },
  { id: 4, name: "Борщ", description: "Қызылша, ет, картоп", price: "2000 ₸", image: "https://images.gastronom.ru/WyFFJ7awV4YfF3ica9y6p-2r8cN66DT0n7Llxf9AupE/pr:recipe-cover-image/g:ce/rs:auto:0:0:0/L2Ntcy9hbGwtaW1hZ2VzLzhmMGJmODUwLTQ5YzQtNGNiMi04NzE3LWM4MTI1MDZmZTY0MC5qcGc.webp", category: "Суптар" },
  { id: 5, name: "Плов", description: "Сәбіз, күріш, ет", price: "2600 ₸", image: "https://www.orexca.com/img/cuisine/plov/uzbek-pilaf.jpg", category: "Ыстық тағамдар" },
  { id: 6, name: "Кола 0.5л", description: "Салқын газдалған сусын", price: "600 ₸", image: "https://cdn-kz3.foodpicasso.com/assets/2024/09/03/a175a78b81205d7ea6b74e8d90b26c2f---png_1000x_103c0_convert.png", category: "Сусындар" },
  { id: 7, name: "Пицца Пепперони", description: "Пепперони, моцарелла, томат тұздығы", price: "2700 ₸", image: "https://nicecook.ru/wp-content/uploads/2020/05/domashnyaya-picca-pepperoni-gotovaya-picca.jpg", category: "Пиццалар" },
  { id: 8, name: "Мимоза салаты", description: "Балық, жұмыртқа, майонез", price: "1800 ₸", image: "https://zira.uz/wp-content/uploads/2019/11/mimoza.jpg", category: "Салаттар" },
  { id: 9, name: "Sprite 0.5л", description: "Салқын газдалған сусын", price: "600 ₸", image: "https://prinesi.kz/wp-content/uploads/2023/05/Sprite-05.webp", category: "Сусындар" },
  { id: 10, name: "Fanta 0.5л", description: "Салқын газдалған сусын", price: "600 ₸", image: "https://mezehub.com/cdn/shop/products/fanta_0.5l_0e8c392d-c3cb-4d14-8714-6ccbf81cdc7f.png?v=1587588292", category: "Сусындар" },
  { id: 11, name: "Tassay 0.5л", description: "Салқын газдалған сусын", price: "350 ₸", image: "https://arbuz.kz/image/s3/arbuz-kz-products/20706-001.jpg?_c=1707738872", category: "Сусындар" },
  { id: 12, name: "Piko 0.5л", description: "Салқын газдалған сусын", price: "650 ₸", image: "https://static.insales-cdn.com/images/products/1/141/970203277/import_files_37_37fabad7027f11eb80c4ac1f6bba4f3f_8c5bbff9e52611efbcb5581122c6e6bc.png", category: "Сусындар" },
  { id: 13, name: "Лимонат мохито клубничный 1л", description: "Салқын газдалған сусын", price: "900 ₸", image: "https://pizzalaroma.kz/upload/iblock/cc8/cc8f204535597aecf71ea30e5821fff8.jpg", category: "Сусындар" },
  { id: 14, name: "Лимонат киви лимон 1л", description: "Салқын газдалған сусын", price: "950 ₸", image: "https://pizzalaroma.kz/upload/iblock/1b7/1b77b1dc30bd65601db7a0d366d515d2.jpg", category: "Сусындар" },
  { id: 15, name: "Рамен", description: "Лосось филесі, бидай кеспесі, тауық жұмыртқасы", price: "3000 ₸", image: "https://img.freepik.com/free-photo/steaming-bowl-delicious-ramen_23-2151997976.jpg?semt=ais_hybrid&w=740&q=80", category: "Суптар" },
  { id: 16, name: "Балық сорпасы", description: "Жұмсақ балық еті хош иісті дәмдеуіштермен біріктірілген", price: "2500 ₸", image: "https://pizzalaroma.kz/upload/iblock/0f3/0f3003de6a5563533e8f74534fdfa38b.jpg", category: "Суптар" },
  { id: 17, name: "Альфредо паста", description: "Үйде дайындалған макарон, тауық еті, пармезан, кілегейлі саңырауқұлақ соусы", price: "2500 ₸", image: "https://avatars.mds.yandex.net/get-vertis-journal/4465444/35733a3e-10af-4633-a2cd-de8820a54379.jpeg/1600x1600", category: "Ыстық тағамдар" },
];

const categories = [...new Set(menuItems.map(item => item.category))];

function Menu({ addToCart, openCart }) {
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const filteredItems = menuItems.filter(item => item.category === selectedCategory);

  return (
    <div className="px-4 sm:px-6 lg:px-12 py-8 max-w-screen-xl mx-auto">
      <div className='flex justify-between'>
        <div className='flex flex-col gap-3 sm:gap-5'>
          <p className='text-blue-200 font-extrabold text-sm sm:text-base'>
            Жұмыс уақыты: <br />
            <strong className='text-[15px] sm:text-[18px] text-gray-300'>07:00-ден 23:00-ге дейін</strong>
          </p>
          <p className='text-blue-200 font-extrabold text-sm sm:text-base'>
            Байланыстар: <br />
            <WhatsAppIcon className='text-green-400 text-base sm:text-xl' /> 
            <strong className='text-[15px] sm:text-[18px] text-gray-300'>+7 777 111 00 22</strong>
          </p>
        </div>
        <ShoppingCartCheckoutIcon
          fontSize='large'
          className='text-white cursor-pointer hover:text-sky-700 hover:scale-110 transition-transform duration-700'
          onClick={openCart}
        />
      </div>

      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-6 sm:mb-8 text-yellow-500 text-center leading-tight mt-5">
        Дәмді тағам <br className="hidden sm:block" /> ресторанына қош келдіңіз!
      </h1>
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 text-center text-blue-300">
        Біздің Мәзір
      </h2>

      <nav className="text-lg sm:text-xl font-bold mb-8">
        <ul className="flex flex-wrap gap-3 sm:gap-10 justify-center text-gray-300">
          {categories.map(category => (
            <li
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`cursor-pointer transition ${selectedCategory === category ? "text-amber-500 underline" : "hover:text-gray-400"}`}
            >
              {category}
            </li>
          ))}
        </ul>
      </nav>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredItems.map(item => (
          <div key={item.id} className="flex flex-col justify-between bg-gray-100 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow min-h-[420px]">
            <img src={item.image} alt={item.name} className="w-full h-40 object-contain" />
            <div className="p-4 flex flex-col justify-between flex-grow">
              <div className='flex flex-col items-center gap-1 flex-grow'>
                <h4 className="text-lg sm:text-xl font-semibold mb-2 text-center">{item.name}</h4>
                <p className="text-gray-600 mb-2 text-sm sm:text-base">{item.description}</p>
              </div>
              <div className='flex flex-col gap-2'>
                <p className="text-md sm:text-lg font-bold text-red-800">{item.price}</p>
                <button
                  onClick={() => addToCart(item)}
                  className='bg-sky-600 text-white p-2 rounded cursor-pointer hover:bg-sky-700 hover:scale-105 transition-transform duration-700'
                >
                  Себетке қосу
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;
