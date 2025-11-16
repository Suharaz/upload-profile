# Profile Manager - Next.js & PostgreSQL

Ứng dụng web quản lý profile người dùng được xây dựng với Next.js 14 và PostgreSQL.

## Tính năng

- Đăng ký tài khoản với email và mật khẩu
- Đăng nhập/Đăng xuất
- Tạo và chỉnh sửa profile cá nhân
- Xác thực JWT với cookie
- Giao diện hiện đại, responsive

## Công nghệ sử dụng

- **Next.js 14** - React Framework với App Router
- **TypeScript** - Type safety
- **PostgreSQL** - Database
- **bcrypt** - Mã hóa mật khẩu
- **jose** - JWT authentication

## Cài đặt

### 1. Clone repository

```bash
git clone <repository-url>
cd upload-profile
```

### 2. Cài đặt dependencies

```bash
npm install
```

### 3. Cấu hình Database

Tạo database PostgreSQL:

```bash
# Đăng nhập vào PostgreSQL
psql -U postgres

# Tạo database
CREATE DATABASE profile_db;
```

Chạy schema để tạo tables:

```bash
psql -U postgres -d profile_db -f schema.sql
```

### 4. Cấu hình biến môi trường

Tạo file `.env` từ `.env.example`:

```bash
cp .env.example .env
```

Cập nhật các giá trị trong file `.env`:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/profile_db
JWT_SECRET=your-super-secret-jwt-key-change-this
```

### 5. Chạy ứng dụng

```bash
# Development mode
npm run dev

# Build for production
npm run build
npm start
```

Truy cập http://localhost:3000

## Cấu trúc dự án

```
upload-profile/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── register/route.ts    # API đăng ký
│   │   │   ├── login/route.ts       # API đăng nhập
│   │   │   ├── logout/route.ts      # API đăng xuất
│   │   │   └── me/route.ts          # API lấy thông tin user
│   │   └── profile/route.ts         # API CRUD profile
│   ├── register/page.tsx            # Trang đăng ký
│   ├── login/page.tsx               # Trang đăng nhập
│   ├── profile/page.tsx             # Trang profile
│   ├── layout.tsx                   # Layout chung
│   ├── page.tsx                     # Trang chủ
│   └── globals.css                  # CSS toàn cục
├── lib/
│   ├── db.ts                        # Database connection
│   └── auth.ts                      # JWT utilities
├── schema.sql                       # Database schema
├── package.json
├── tsconfig.json
└── next.config.js
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Đăng ký tài khoản
- `POST /api/auth/login` - Đăng nhập
- `POST /api/auth/logout` - Đăng xuất
- `GET /api/auth/me` - Lấy thông tin user hiện tại

### Profile

- `GET /api/profile` - Lấy thông tin profile
- `POST /api/profile` - Tạo profile mới
- `PUT /api/profile` - Cập nhật profile

## Database Schema

### Users Table
```sql
- id (SERIAL PRIMARY KEY)
- email (VARCHAR UNIQUE)
- password_hash (VARCHAR)
- created_at (TIMESTAMP)
```

### Profiles Table
```sql
- id (SERIAL PRIMARY KEY)
- user_id (INTEGER FOREIGN KEY)
- full_name (VARCHAR)
- bio (TEXT)
- avatar_url (VARCHAR)
- phone (VARCHAR)
- address (TEXT)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

## Bảo mật

- Mật khẩu được hash với bcrypt (10 rounds)
- JWT token lưu trong HTTP-only cookie
- SQL injection protection với parameterized queries
- CSRF protection với SameSite cookie

## License

MIT