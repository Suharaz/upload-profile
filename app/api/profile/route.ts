import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { query } from '@/lib/db';

// GET - Lấy thông tin profile
export async function GET() {
  try {
    const session = await getSession();

    if (!session) {
      return NextResponse.json(
        { error: 'Chưa đăng nhập' },
        { status: 401 }
      );
    }

    const result = await query(
      'SELECT * FROM profiles WHERE user_id = $1',
      [session.userId]
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        { profile: null },
        { status: 200 }
      );
    }

    return NextResponse.json({
      profile: result.rows[0],
    });
  } catch (error) {
    console.error('Get profile error:', error);
    return NextResponse.json(
      { error: 'Đã xảy ra lỗi khi lấy thông tin profile' },
      { status: 500 }
    );
  }
}

// POST - Tạo profile mới
export async function POST(request: NextRequest) {
  try {
    const session = await getSession();

    if (!session) {
      return NextResponse.json(
        { error: 'Chưa đăng nhập' },
        { status: 401 }
      );
    }

    const { full_name, bio, avatar_url, phone, address } = await request.json();

    // Check if profile already exists
    const existingProfile = await query(
      'SELECT * FROM profiles WHERE user_id = $1',
      [session.userId]
    );

    if (existingProfile.rows.length > 0) {
      return NextResponse.json(
        { error: 'Profile đã tồn tại. Vui lòng sử dụng PUT để cập nhật' },
        { status: 400 }
      );
    }

    // Create profile
    const result = await query(
      `INSERT INTO profiles (user_id, full_name, bio, avatar_url, phone, address)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [session.userId, full_name, bio, avatar_url, phone, address]
    );

    return NextResponse.json({
      message: 'Tạo profile thành công',
      profile: result.rows[0],
    });
  } catch (error) {
    console.error('Create profile error:', error);
    return NextResponse.json(
      { error: 'Đã xảy ra lỗi khi tạo profile' },
      { status: 500 }
    );
  }
}

// PUT - Cập nhật profile
export async function PUT(request: NextRequest) {
  try {
    const session = await getSession();

    if (!session) {
      return NextResponse.json(
        { error: 'Chưa đăng nhập' },
        { status: 401 }
      );
    }

    const { full_name, bio, avatar_url, phone, address } = await request.json();

    // Update profile
    const result = await query(
      `UPDATE profiles
       SET full_name = $1, bio = $2, avatar_url = $3, phone = $4, address = $5, updated_at = CURRENT_TIMESTAMP
       WHERE user_id = $6
       RETURNING *`,
      [full_name, bio, avatar_url, phone, address, session.userId]
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: 'Profile không tồn tại. Vui lòng tạo profile trước' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: 'Cập nhật profile thành công',
      profile: result.rows[0],
    });
  } catch (error) {
    console.error('Update profile error:', error);
    return NextResponse.json(
      { error: 'Đã xảy ra lỗi khi cập nhật profile' },
      { status: 500 }
    );
  }
}
