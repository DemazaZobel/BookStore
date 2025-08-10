import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Spin, Alert, Rate, List, Avatar, Form, Input, Button, message } from 'antd';
import { useBookDetail, useBookReviews, usePostReview } from '../features/books/useBookDetail';

const { TextArea } = Input;

const BookDetail = () => {
  const { id } = useParams();
  const { data: book, isLoading: bookLoading, error: bookError } = useBookDetail(id);
  const { data: reviews, isLoading: reviewsLoading, error: reviewsError } = useBookReviews(id);
  const postReviewMutation = usePostReview(id);

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  if (bookLoading) return <Spin tip="Loading book..." style={{ marginTop: 50 }} />;
  if (bookError) return <Alert message="Failed to load book" type="error" />;

  if (reviewsLoading) return <Spin tip="Loading reviews..." style={{ marginTop: 50 }} />;
  if (reviewsError) return <Alert message="Failed to load reviews" type="error" />;

  const handleSubmit = () => {
    if (rating === 0 || comment.trim() === '') {
      message.error('Please provide rating and comment');
      return;
    }
    postReviewMutation.mutate(
      { bookId: id, rating, comment },
      {
        onSuccess: () => {
          message.success('Review submitted!');
          setRating(0);
          setComment('');
        },
        onError: () => {
          message.error('Failed to submit review');
        },
      }
    );
  };

  // Calculate average rating
  const avgRating =
    reviews.length === 0
      ? 0
      : reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  return (
    <div style={{ padding: 24, maxWidth: 800, margin: 'auto' }}>
      <h1>{book.title}</h1>
      <img
        src={book.imageUrl}
        alt={book.title}
        style={{ width: '100%', maxHeight: 400, objectFit: 'cover', marginBottom: 20 }}
      />
      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Category:</strong> {book.bookCategory?.category}</p>
      <p><strong>Price:</strong> ${book.price}</p>
      <p>{book.description}</p>

      <div style={{ marginTop: 40 }}>
        <h2>Reviews ({reviews.length})</h2>
        <Rate disabled allowHalf value={avgRating} />
        <List
          itemLayout="horizontal"
          dataSource={reviews}
          renderItem={(review) => (
            <List.Item>
              <List.Item.Meta
                avatar={<Avatar>{review.user.name[0]}</Avatar>}
                title={`${review.user.name} - `}
                description={
                  <>
                    <Rate disabled value={review.rating} />
                    <p>{review.comment}</p>
                  </>
                }
              />
            </List.Item>
          )}
          locale={{ emptyText: 'No reviews yet' }}
        />
      </div>

      <div style={{ marginTop: 40 }}>
        <h3>Add Your Review</h3>
        <Form onFinish={handleSubmit}>
          <Form.Item>
            <Rate onChange={setRating} value={rating} />
          </Form.Item>
          <Form.Item>
            <TextArea
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write your review"
            />
          </Form.Item>
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={postReviewMutation.isLoading}
            >
              Submit Review
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default BookDetail;
