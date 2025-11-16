import Link from 'next/link';

export default function Home() {
  return (
    <div className="container">
      <div style={{ textAlign: 'center', marginTop: '100px' }}>
        <h1 style={{ color: 'white', fontSize: '3em', marginBottom: '20px' }}>
          Chào mừng đến với Profile Manager
        </h1>
        <p style={{ color: 'white', fontSize: '1.2em', marginBottom: '40px' }}>
          Quản lý thông tin cá nhân của bạn một cách dễ dàng
        </p>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
          <Link href="/register" className="btn btn-primary" style={{ width: 'auto' }}>
            Đăng ký
          </Link>
          <Link href="/login" className="btn btn-secondary">
            Đăng nhập
          </Link>
        </div>
      </div>
    </div>
  );
}
