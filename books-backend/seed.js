import { book, bookCategory } from "./models/index.js";

const booksData = [
  {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    description: "A novel about the American dream and tragedy in the 1920s.",
    category: "Classic Literature",
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/f/f7/TheGreatGatsby_1925jacket.jpeg",
    price: 12.99,
  },
  {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    description: "A story about racial injustice in the Deep South.",
    category: "Classic Literature",
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/7/79/To_Kill_a_Mockingbird.JPG",
    price: 14.99,
  },
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    description: "A handbook of agile software craftsmanship.",
    category: "Programming",
    imageUrl: "https://images-na.ssl-images-amazon.com/images/I/41xShlnTZTL._SX374_BO1,204,203,200_.jpg",
    price: 29.99,
  },
  {
    title: "You Don't Know JS",
    author: "Kyle Simpson",
    description: "A deep dive into JavaScript language features.",
    category: "Programming",
    imageUrl: "https://images-na.ssl-images-amazon.com/images/I/51n2bA07c6L._SX376_BO1,204,203,200_.jpg",
    price: 24.99,
  },
  {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    description: "A fantasy novel and prelude to The Lord of the Rings.",
    category: "Fantasy",
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/4/4a/TheHobbit_FirstEdition.jpg",
    price: 19.99,
  },
  {
    title: "1984",
    author: "George Orwell",
    description: "Dystopian novel about totalitarian regime.",
    category: "Dystopian",
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/c/c3/1984first.jpg",
    price: 13.99,
  },
  {
    title: "Brave New World",
    author: "Aldous Huxley",
    description: "A futuristic dystopian society and social engineering.",
    category: "Dystopian",
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/6/62/BraveNewWorld_FirstEdition.jpg",
    price: 15.99,
  },
  {
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt and David Thomas",
    description: "Tips and best practices for software developers.",
    category: "Programming",
    imageUrl: "https://images-na.ssl-images-amazon.com/images/I/41as+WafrFL._SX396_BO1,204,203,200_.jpg",
    price: 34.99,
  },
  {
    title: "Harry Potter and the Sorcerer's Stone",
    author: "J.K. Rowling",
    description: "The first book in the Harry Potter series.",
    category: "Fantasy",
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/6/6b/HP1cover.jpg",
    price: 18.99,
  },
  {
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    description: "A story about teenage alienation and angst.",
    category: "Classic Literature",
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/3/32/Rye_catcher.jpg",
    price: 11.99,
  },
  {
    title: "Eloquent JavaScript",
    author: "Marijn Haverbeke",
    description: "A modern introduction to JavaScript programming.",
    category: "Programming",
    imageUrl: "https://eloquentjavascript.net/img/cover.jpg",
    price: 25.0,
  },
  {
    title: "Game of Thrones",
    author: "George R.R. Martin",
    description: "Epic fantasy series set in the Seven Kingdoms.",
    category: "Fantasy",
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/9/93/Game_of_Thrones_Season_1_DVD.jpg",
    price: 21.99,
  },
  {
    title: "The Lean Startup",
    author: "Eric Ries",
    description: "Methodology for developing businesses and products.",
    category: "Business",
    imageUrl: "https://images-na.ssl-images-amazon.com/images/I/81-QB7nDh4L.jpg",
    price: 17.99,
  },
  {
    title: "The Art of War",
    author: "Sun Tzu",
    description: "Ancient Chinese military treatise.",
    category: "Philosophy",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/3/3b/Suntzu.gif",
    price: 9.99,
  },
  {
    title: "The Design of Everyday Things",
    author: "Don Norman",
    description: "How design serves human needs.",
    category: "Design",
    imageUrl: "https://images-na.ssl-images-amazon.com/images/I/41sZ0hNte-L._SX331_BO1,204,203,200_.jpg",
    price: 20.0,
  },
];

async function seedBooks() {
  try {
    for (const b of booksData) {
      // Find or create category
      let [category] = await bookCategory.findOrCreate({
        where: { category: b.category },
        defaults: { category: b.category },
      });

      // Create book linked to category
      await book.create({
        title: b.title,
        author: b.author,
        description: b.description,
        categoryId: category.id,
        imageUrl: b.imageUrl,
        price: b.price,
      });
    }
    console.log("Books seeded!");
    process.exit();
  } catch (err) {
    console.error("Failed to seed books:", err);
    process.exit(1);
  }
}

seedBooks();
