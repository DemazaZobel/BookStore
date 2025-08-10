import React, { useState, useEffect } from 'react';
import { Spin, Alert, Form, Input, Button, Upload, message, Avatar } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { useUserProfile, useUpdateUserProfile } from '../features/users/useUserProfile';

const Profile = () => {
  const { data: user, isLoading, error } = useUserProfile();
  const updateMutation = useUpdateUserProfile();

  const [form] = Form.useForm();
  const [profilePic, setProfilePic] = useState(null);

  useEffect(() => {
    if (user) {
      form.setFieldsValue({
        name: user.name,
        email: user.email,
      });
      setProfilePic(user.profilePictureUrl || null);
    }
  }, [user]);

  if (isLoading) return <Spin tip="Loading profile..." style={{ marginTop: 50 }} />;
  if (error) return <Alert message="Failed to load profile" type="error" />;

  const onFinish = (values) => {
    updateMutation.mutate(
      { ...values, profilePicture: profilePic },
      {
        onSuccess: () => {
          message.success('Profile updated!');
        },
        onError: () => {
          message.error('Failed to update profile');
        },
      }
    );
  };

  const beforeUpload = (file) => {
    const isImage = file.type.startsWith('image/');
    if (!isImage) {
      message.error('You can only upload image files!');
    } else {
      setProfilePic(file);
    }
    // Prevent auto upload
    return false;
  };

  return (
    <div style={{ maxWidth: 500, margin: 'auto', marginTop: 40 }}>
      <h2>Your Profile</h2>
      <Avatar
        size={100}
        src={profilePic && (typeof profilePic === 'string' ? profilePic : URL.createObjectURL(profilePic))}
        style={{ marginBottom: 20 }}
      />
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item name="name" label="Name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="email" label="Email" rules={[{ type: 'email', required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Profile Picture">
          <Upload beforeUpload={beforeUpload} showUploadList={false}>
            <Button icon={<UploadOutlined />}>Select Image</Button>
          </Upload>
        </Form.Item>
        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            loading={updateMutation.isLoading}
            disabled={updateMutation.isLoading}
          >
            Update Profile
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default Profile;
