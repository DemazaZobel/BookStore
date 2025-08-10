import React, { useState, useEffect } from 'react';
import {
  Tabs,
  Table,
  Button,
  Modal,
  Form,
  Input,
  message,
  Popconfirm,
  Upload,
  Select,
} from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import axiosInstance from '../api/axiosInstance'; // your configured axios
import {
  useAdminBooks,
  useAddBook,
  useUpdateBook,
  useDeleteBook,
  useAdminUsers,
  useDeleteUser,
  useAdminReviews,
  useDeleteReview,
} from '../features/admin/useAdminApi';

const { Search } = Input;

const AdminDashboard = () => {
  // Search state for books
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch books with search param
  const {
    data: books = [],
    isLoading: loadingBooks,
    refetch,
  } = useAdminBooks(searchTerm);

  // Other mutations
  const addBookMutation = useAddBook();
  const updateBookMutation = useUpdateBook();
  const deleteBookMutation = useDeleteBook();

  const { data: users = [], isLoading: loadingUsers } = useAdminUsers();
  const deleteUserMutation = useDeleteUser();

  const { data: reviews = [], isLoading: loadingReviews } = useAdminReviews();
  const deleteReviewMutation = useDeleteReview();

  // Modal/form states
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [fileList, setFileList] = useState([]);
  const [categories, setCategories] = useState([]);

  const [form] = Form.useForm();

  // Load categories once on mount
  useEffect(() => {
    axiosInstance
      .get('/book-categories')
      .then((res) => setCategories(res.data))
      .catch(() => message.error('Failed to load categories'));
  }, []);

  // Show Add Book modal
  const showAddModal = () => {
    setEditingBook(null);
    form.resetFields();
    setFileList([]);
    setIsModalVisible(true);
  };

  // Show Edit Book modal
  const showEditModal = (record) => {
    setEditingBook(record);
    form.setFieldsValue({
      title: record.title,
      author: record.author,
      description: record.description,
      price: record.price,
      categoryId: record.categoryId,
    });
    setFileList(
      record.imageUrl
        ? [
            {
              uid: '-1',
              name: 'image.png',
              status: 'done',
              url: record.imageUrl,
            },
          ]
        : []
    );
    setIsModalVisible(true);
  };

  // Upload props for book image
  const uploadProps = {
    beforeUpload: (file) => {
      setFileList([file]);
      return false; // prevent auto upload
    },
    onRemove: () => setFileList([]),
    fileList,
    listType: 'picture',
  };

  // Handle modal submit (add or update book)
  const handleOk = () => {
    form.validateFields().then((values) => {
      const formData = new FormData();
      formData.append('title', values.title);
      formData.append('author', values.author);
      formData.append('description', values.description);
      formData.append('price', values.price);
      formData.append('categoryId', values.categoryId);
      if (fileList.length > 0 && !fileList[0].url) {
        formData.append('image', fileList[0]);
      }

      if (editingBook) {
        updateBookMutation.mutate(
          { id: editingBook.id, data: formData },
          {
            onSuccess: () => {
              message.success('Book updated!');
              setIsModalVisible(false);
              setFileList([]);
              refetch();
            },
            onError: () => message.error('Failed to update book'),
          }
        );
      } else {
        addBookMutation.mutate(formData, {
          onSuccess: () => {
            message.success('Book added!');
            setIsModalVisible(false);
            setFileList([]);
            refetch();
          },
          onError: () => message.error('Failed to add book'),
        });
      }
    });
  };

  // Delete handlers
  const handleDeleteBook = (id) => {
    deleteBookMutation.mutate(id, {
      onSuccess: () => {
        message.success('Book deleted');
        refetch();
      },
      onError: () => message.error('Failed to delete book'),
    });
  };

  const handleDeleteUser = (id) => {
    deleteUserMutation.mutate(id, {
      onSuccess: () => message.success('User deleted'),
      onError: () => message.error('Failed to delete user'),
    });
  };

  const handleDeleteReview = (id) => {
    deleteReviewMutation.mutate(id, {
      onSuccess: () => message.success('Review deleted'),
      onError: () => message.error('Failed to delete review'),
    });
  };

  // Columns
  const bookColumns = [
    { title: 'Title', dataIndex: 'title', key: 'title' },
    { title: 'Author', dataIndex: 'author', key: 'author' },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <>
          <Button type="link" onClick={() => showEditModal(record)}>
            Edit
          </Button>
          <Popconfirm
            title="Are you sure to delete this book?"
            onConfirm={() => handleDeleteBook(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button danger type="link">
              Delete
            </Button>
          </Popconfirm>
        </>
      ),
    },
  ];

  const userColumns = [
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    { title: 'Role', dataIndex: 'role', key: 'role' },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Popconfirm
          title="Are you sure to delete this user?"
          onConfirm={() => handleDeleteUser(record.id)}
          okText="Yes"
          cancelText="No"
        >
          <Button danger type="link">
            Delete
          </Button>
        </Popconfirm>
      ),
    },
  ];

  const reviewColumns = [
    { title: 'User', dataIndex: 'userName', key: 'userName' },
    { title: 'Book', dataIndex: 'bookTitle', key: 'bookTitle' },
    { title: 'Rating', dataIndex: 'rating', key: 'rating' },
    { title: 'Comment', dataIndex: 'comment', key: 'comment' },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Popconfirm
          title="Are you sure to delete this review?"
          onConfirm={() => handleDeleteReview(record.id)}
          okText="Yes"
          cancelText="No"
        >
          <Button danger type="link">
            Delete
          </Button>
        </Popconfirm>
      ),
    },
  ];

  // Search handler
  const onSearch = (value) => {
    setSearchTerm(value);
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Admin Dashboard</h1>
      <Tabs defaultActiveKey="books" type="card">
        <Tabs.TabPane tab="Books" key="books">
          <Search
            placeholder="Search books by title or author"
            allowClear
            enterButton="Search"
            size="middle"
            onSearch={onSearch}
            style={{ width: 300, marginBottom: 16 }}
          />
          <Button
            type="primary"
            style={{ marginLeft: 8, marginBottom: 16 }}
            onClick={showAddModal}
            loading={addBookMutation.isLoading || updateBookMutation.isLoading}
          >
            Add Book
          </Button>
          <Table
            columns={bookColumns}
            dataSource={books}
            rowKey="id"
            loading={loadingBooks}
          />
        </Tabs.TabPane>

        <Tabs.TabPane tab="Users" key="users">
          <Table
            columns={userColumns}
            dataSource={users}
            rowKey="id"
            loading={loadingUsers}
          />
        </Tabs.TabPane>

        <Tabs.TabPane tab="Reviews" key="reviews">
          <Table
            columns={reviewColumns}
            dataSource={reviews}
            rowKey="id"
            loading={loadingReviews}
          />
        </Tabs.TabPane>
      </Tabs>

      <Modal
        title={editingBook ? 'Edit Book' : 'Add Book'}
        visible={isModalVisible}
        onOk={handleOk}
        onCancel={() => setIsModalVisible(false)}
        okButtonProps={{
          loading: addBookMutation.isLoading || updateBookMutation.isLoading,
        }}
      >
        <Form form={form} layout="vertical" name="bookForm">
          <Form.Item
            name="title"
            label="Title"
            rules={[{ required: true, message: 'Please input the book title' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="author"
            label="Author"
            rules={[{ required: true, message: 'Please input the author name' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="description"
            label="Description"
            rules={[{ required: true, message: 'Please input the description' }]}
          >
            <Input.TextArea rows={3} />
          </Form.Item>
          <Form.Item
            name="price"
            label="Price"
            rules={[{ required: true, message: 'Please input the price' }]}
          >
            <Input type="number" min={0} />
          </Form.Item>
          <Form.Item
            name="categoryId"
            label="Category"
            rules={[{ required: true, message: 'Please select a category' }]}
          >
            <Select placeholder="Select a category" loading={!categories.length}>
              {categories.map((cat) => (
                <Select.Option key={cat.id} value={cat.id}>
                  {cat.category}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item label="Book Image">
            <Upload {...uploadProps}>
              <Button icon={<UploadOutlined />}>Select Image</Button>
            </Upload>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default AdminDashboard;
