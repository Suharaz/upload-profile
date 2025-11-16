'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface Profile {
  id: number;
  user_id: number;
  full_name: string;
  bio: string;
  avatar_url: string;
  phone: string;
  address: string;
  created_at: string;
  updated_at: string;
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const router = useRouter();

  const [formData, setFormData] = useState({
    full_name: '',
    bio: '',
    avatar_url: '',
    phone: '',
    address: '',
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await fetch('/api/profile');

      if (res.status === 401) {
        router.push('/login');
        return;
      }

      const data = await res.json();

      if (data.profile) {
        setProfile(data.profile);
        setFormData({
          full_name: data.profile.full_name || '',
          bio: data.profile.bio || '',
          avatar_url: data.profile.avatar_url || '',
          phone: data.profile.phone || '',
          address: data.profile.address || '',
        });
      } else {
        // No profile yet, enable editing mode
        setIsEditing(true);
      }
    } catch (err) {
      setError('Không thể tải thông tin profile');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSaving(true);

    try {
      const method = profile ? 'PUT' : 'POST';
      const res = await fetch('/api/profile', {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Đã xảy ra lỗi');
        return;
      }

      setSuccess(profile ? 'Cập nhật profile thành công!' : 'Tạo profile thành công!');
      setProfile(data.profile);
      setIsEditing(false);

      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Đã xảy ra lỗi khi lưu profile');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/login');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div style={{ textAlign: 'center', marginTop: '100px', color: 'white' }}>
          <h2>Đang tải...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="nav">
        <h2 style={{ color: '#667eea' }}>Profile Manager</h2>
        <div className="nav-links">
          <button onClick={handleLogout} className="btn btn-danger">
            Đăng xuất
          </button>
        </div>
      </div>

      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {!isEditing && profile ? (
          <>
            <div className="profile-header">
              <h1>Profile của bạn</h1>
              {profile.avatar_url && (
                <img
                  src={profile.avatar_url}
                  alt="Avatar"
                  className="profile-avatar"
                />
              )}
            </div>

            <div className="card">
              <div style={{ marginBottom: '20px' }}>
                <button
                  onClick={() => setIsEditing(true)}
                  className="btn btn-primary"
                >
                  Chỉnh sửa Profile
                </button>
              </div>

              <div className="profile-info">
                <div>
                  <h3 style={{ marginBottom: '10px', color: '#667eea' }}>Họ và tên</h3>
                  <p>{profile.full_name || 'Chưa cập nhật'}</p>
                </div>

                <div>
                  <h3 style={{ marginBottom: '10px', color: '#667eea' }}>Số điện thoại</h3>
                  <p>{profile.phone || 'Chưa cập nhật'}</p>
                </div>

                <div style={{ gridColumn: '1 / -1' }}>
                  <h3 style={{ marginBottom: '10px', color: '#667eea' }}>Địa chỉ</h3>
                  <p>{profile.address || 'Chưa cập nhật'}</p>
                </div>

                <div style={{ gridColumn: '1 / -1' }}>
                  <h3 style={{ marginBottom: '10px', color: '#667eea' }}>Giới thiệu</h3>
                  <p>{profile.bio || 'Chưa cập nhật'}</p>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="card">
            <h1 style={{ marginBottom: '30px', color: '#667eea' }}>
              {profile ? 'Chỉnh sửa Profile' : 'Tạo Profile'}
            </h1>

            {error && <div className="error">{error}</div>}
            {success && <div className="success">{success}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="full_name">Họ và tên</label>
                <input
                  type="text"
                  id="full_name"
                  value={formData.full_name}
                  onChange={(e) =>
                    setFormData({ ...formData, full_name: e.target.value })
                  }
                  placeholder="Nguyễn Văn A"
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Số điện thoại</label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="0123456789"
                />
              </div>

              <div className="form-group">
                <label htmlFor="address">Địa chỉ</label>
                <input
                  type="text"
                  id="address"
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  placeholder="123 Đường ABC, Quận XYZ, TP. HCM"
                />
              </div>

              <div className="form-group">
                <label htmlFor="avatar_url">URL Avatar</label>
                <input
                  type="url"
                  id="avatar_url"
                  value={formData.avatar_url}
                  onChange={(e) =>
                    setFormData({ ...formData, avatar_url: e.target.value })
                  }
                  placeholder="https://example.com/avatar.jpg"
                />
              </div>

              <div className="form-group">
                <label htmlFor="bio">Giới thiệu</label>
                <textarea
                  id="bio"
                  value={formData.bio}
                  onChange={(e) =>
                    setFormData({ ...formData, bio: e.target.value })
                  }
                  placeholder="Viết vài dòng về bản thân..."
                />
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? 'Đang lưu...' : 'Lưu Profile'}
                </button>
                {profile && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditing(false);
                      setError('');
                      setSuccess('');
                    }}
                    className="btn btn-secondary"
                  >
                    Hủy
                  </button>
                )}
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
