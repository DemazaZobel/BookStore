import { book as Book, bookCategory, review, user } from "../models/index.js";

export const getAllBooks = async (page, limit, search) => {
  const offset = (page - 1) * limit;

  const whereClause = {};

  if (search) {
    whereClause[Op.or] = [
      { title: { [Op.iLike]: `%${search}%` } },
      { author: { [Op.iLike]: `%${search}%` } },
    ];
  }

  const result = await Book.findAndCountAll({
    where: whereClause,
    limit,
    offset,
    order: [['id', 'DESC']],
  });

  return result; // { rows, count }
};
  

export const getBookById = async (id) => {
  return await Book.findByPk(id, {
    include: [
      { model: bookCategory, attributes: ["category"] },
      {
        model: review,
        include: [
          { model: user, attributes: ["id", "name"] }, // Review author info
        ],
      },
    ],
  });
};

export const createBook = async (data) => {
  // Optionally validate categoryId exists
  const category = await bookCategory.findByPk(data.categoryId);
  if (!category) throw new Error("Invalid categoryId");

  const newBook = await Book.create(data);
  return newBook;
};

export const updateBook = async (id, data) => {
  const bookData = await Book.findByPk(id);
  if (!bookData) throw new Error("Book not found");

  if (data.categoryId) {
    const category = await bookCategory.findByPk(data.categoryId);
    if (!category) throw new Error("Invalid categoryId");
  }

  await bookData.update(data);
  return bookData;
};

export const deleteBook = async (id) => {
  const bookData = await Book.findByPk(id);
  if (!bookData) throw new Error("Book not found");

  await bookData.destroy();
};
