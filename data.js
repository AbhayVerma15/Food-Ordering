// seed.js
const mongoose = require('mongoose');
const MenuItem = require('./models/MenuItem'); // updated model path

mongoose.connect('mongodb://127.0.0.1:27017/foodOrderDB', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

const menuItems = [
  { 
    name: 'Pizza', 
    description: 'Cheesy delight with your favorite toppings.', 
    rating: 5, 
    price: 399.00, 
    imageUrl: 'https://content.jdmagicbox.com/comp/barnala/z6/9999p1679.1679.190911024953.c4z6/catalogue/crispy-pizza-cafe-tapa-barnala-pizza-outlets-46mxfj9w42.jpg' 
  },
  { 
    name: 'Burger', 
    description: 'Juicy grilled burger with fresh veggies.', 
    rating: 4, 
    price: 199.00, 
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGsTZYAN08szrtQygznXWvvxJIjkvcpkf47Q&s' 
  },
  { 
    name: 'Pasta', 
    description: 'Classic Italian pasta tossed in a rich, flavorful sauce.', 
    rating: 5, 
    price: 249.00, 
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTWI4GpOMJ-63ZhjNUV5sKB3U3yRDCgjsEmA&s' 
  },
  { 
    name: 'Salad', 
    description: 'Fresh green salad with vinaigrette dressing.', 
    rating: 4, 
    price: 159.00, 
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkefSmsYCLFLGyqUneY7AG0VWekoz66RaFEQ&s' 
  },
  { 
    name: 'Sushi', 
    description: 'Delicious sushi rolls with wasabi and soy sauce.', 
    rating: 3, 
    price: 599.00, 
    imageUrl: 'https://production-partner-cdn.s3.amazonaws.com/general-files/1f6fb06d-2eff-49c4-87b8-15fc3c971942.jpg' 
  },
  { 
    name: 'Tacos', 
    description: 'Mexican tacos with beef and salsa.', 
    rating: 4, 
    price: 299.00, 
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3iztAxj6UlsGOIa6Zf6ikmbhJBeq2RCXK-g&s' 
  },
  { 
    name: 'Fried Rice', 
    description: 'Spicy fried rice with vegetables and egg.', 
    rating: 3, 
    price: 179.00, 
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQAwI-oDBN9Z9KPcSMAXSlqTIlvGC-imEyOw&s' 
  },
  { 
    name: 'Biryani', 
    description: 'Fragrant rice dish with chicken and spices.', 
    rating: 4, 
    price: 349.00, 
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT39283xou5XB9YAEsjhnMeIOQAmdSYvF0N2A&s' 
  },
  { 
    name: 'Noodles', 
    description: 'Stir-fried noodles with soy and veggies.', 
    rating: 5, 
    price: 219.00, 
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVPvcZIxeA9bZukK18CymY32OqFUTVbkKXgQ&s' 
  },
  { 
    name: 'Sandwich', 
    description: 'Grilled sandwich with cheese and tomato.', 
    rating: 4, 
    price: 189.00, 
    imageUrl: 'https://c.ndtvimg.com/gws/86/assets/1.jpeg' 
  },
  { 
    name: 'Wraps', 
    description: 'Healthy wraps with chicken and veggies.', 
    rating: 3, 
    price: 209.00, 
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRF81RaqFDvCRvmnNOYXaEG-AJmxvUyJ4779Q&s' 
  },
  { 
    name: 'Desserts', 
    description: 'Sweet treats to end your meal.', 
    rating: 4, 
    price: 129.00, 
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUph1Hs_QpFnF8dztldymYUxR4YHjjdaWsMA&s' 
  }
];

MenuItem.insertMany(menuItems)
  .then(() => {
    console.log('Menu items added successfully!');
    mongoose.connection.close();
  })
  .catch(err => {
    console.error(err);
    mongoose.connection.close();
  });