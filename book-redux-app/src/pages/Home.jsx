import React, { useState } from 'react';
import { Row, Col, Pagination, Spin, Alert } from 'antd';
import { useBooks } from '../features/books/useBooks';
import BookCard from '../components/BookCard';

const PAGE_SIZE = 10;

const Home = () => {
  const [page, setPage] = useState(1);
  const { data, isLoading, error } = useBooks(page, PAGE_SIZE);
  console.log('Books data:', data);

  if (isLoading) {
    return (
      <div style={{ marginTop: 50, textAlign: 'center' }}>
        <Spin size="large" />
        <p>Loading books...</p>
      </div>
    );
  }

  if (error) {
    return <Alert message="Error loading books" type="error" showIcon />;
  }

  // Safely fallback to empty array if data or data.data is undefined
  const books = data?.books ?? [];

  return (
    <div style={{ padding: 24 }}>
      <Row gutter={[16, 16]}>
        {books.map((book) => (
          <Col key={book.id} xs={24} sm={12} md={8} lg={6}>
            <BookCard book={book} />
          </Col>
        ))}
      </Row>
      <Pagination
        style={{ marginTop: 20, textAlign: 'center' }}
        current={page}
        pageSize={PAGE_SIZE}
        total={data?.total ?? 0}
        onChange={(p) => setPage(p)}
        showSizeChanger={false}
      />
    </div>
  );
};

export default Home;
