import React from 'react';
import { Card } from 'antd';
import { Link } from 'react-router-dom';

const { Meta } = Card;

const BookCard = ({ book }) => {
  return (
    <Card
      hoverable
      style={{ width: 240, margin: '10px' }}
      cover={<img alt={book.title} src={book.imageUrl} style={{ height: 300, objectFit: 'cover' }} />}
    >
      <Meta
        title={<Link to={`/books/${book.id}`}>{book.title}</Link>}
        description={`Author: ${book.author} - $${book.price}`}
      />
    </Card>
  );
};

export default BookCard;
