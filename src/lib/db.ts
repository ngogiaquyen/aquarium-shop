import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';

if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_PASSWORD || !process.env.DB_NAME) {
  console.error('Missing database environment variables. Please check your .env.local file.');
  console.error('Required: DB_HOST, DB_USER, DB_PASSWORD, DB_NAME');
}

export const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

let initPromise: Promise<void> | null = null;

async function initializeDatabase() {
  console.log('Starting database initialization...');
  console.log('DB_HOST:', process.env.DB_HOST);
  console.log('DB_USER:', process.env.DB_USER);
  console.log('DB_NAME:', process.env.DB_NAME);
  
  const conn = await pool.getConnection();
  try {
    console.log('Database connection established');
    
    // Tạo bảng nếu chưa có
    console.log('Creating categories table...');
    await conn.query(`
      CREATE TABLE IF NOT EXISTS categories (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        slug VARCHAR(100) NOT NULL UNIQUE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);
    console.log('Categories table created');

    console.log('Creating products table...');
    await conn.query(`
      CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        price INT NOT NULL DEFAULT 0,
        image TEXT,
        category VARCHAR(100),
        description TEXT,
        badge ENUM('Hot','New','Sale') NULL
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);
    console.log('Products table created');

    console.log('Creating blog_posts table...');
    await conn.query(`
      CREATE TABLE IF NOT EXISTS blog_posts (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        excerpt TEXT,
        content LONGTEXT,
        tag VARCHAR(100),
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);
    console.log('Blog_posts table created');

    console.log('Creating pages table...');
    await conn.query(`
      CREATE TABLE IF NOT EXISTS pages (
        id INT AUTO_INCREMENT PRIMARY KEY,
        type ENUM('care','contact','warranty','shipping') NOT NULL,
        title VARCHAR(255) NOT NULL,
        body LONGTEXT,
        sort_order INT NOT NULL DEFAULT 0
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);
    console.log('Pages table created');

    console.log('Creating contact_info table...');
    await conn.query(`
      CREATE TABLE IF NOT EXISTS contact_info (
        id INT AUTO_INCREMENT PRIMARY KEY,
        phone VARCHAR(50),
        hotline VARCHAR(50),
        email VARCHAR(255),
        address TEXT,
        hours VARCHAR(255)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);
    console.log('Contact_info table created');

    console.log('Creating orders table...');
    await conn.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id INT AUTO_INCREMENT PRIMARY KEY,
        order_code VARCHAR(50),
        full_name VARCHAR(255) NOT NULL,
        phone VARCHAR(50) NOT NULL,
        email VARCHAR(255),
        address TEXT NOT NULL,
        city VARCHAR(100),
        district VARCHAR(100),
        ward VARCHAR(100),
        payment_method VARCHAR(50),
        note TEXT,
        total INT NOT NULL DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);
    console.log('Orders table created');

    console.log('Creating order_items table...');
    await conn.query(`
      CREATE TABLE IF NOT EXISTS order_items (
        id INT AUTO_INCREMENT PRIMARY KEY,
        order_id INT NOT NULL,
        product_id INT,
        product_name VARCHAR(255),
        price INT NOT NULL,
        quantity INT NOT NULL,
        image TEXT,
        CONSTRAINT fk_order_items_order
          FOREIGN KEY (order_id) REFERENCES orders(id)
          ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);
    console.log('Order_items table created');

    console.log('Creating users table...');
    await conn.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(100) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        role ENUM('admin', 'user') DEFAULT 'admin',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);
    console.log('Users table created');

    // Seed dữ liệu mẫu nếu rỗng
    console.log('Checking for existing data...');
    const [prodCountRows] = await conn.query(`SELECT COUNT(*) as cnt FROM products`);
    const prodCnt = (prodCountRows as { cnt: number }[])[0]?.cnt as number;

    if (!prodCnt) {
      console.log('Seeding categories data...');
      await conn.query(
        `INSERT INTO categories (name, slug) VALUES
          ('Cá Rồng', 'ca-rong'),
          ('Cá Dĩa', 'ca-dia'),
          ('Cá Koi', 'ca-koi'),
          ('Cây Thủy Sinh', 'cay-thuy-sinh')
        ON DUPLICATE KEY UPDATE name = VALUES(name), slug = VALUES(slug);`
      );

      console.log('Seeding products data...');
      await conn.query(
        `INSERT INTO products (name, price, image, category, description, badge) VALUES
          ('Cá Rồng Kim Long Quá Bối', 25000000,
            'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800&h=800&fit=crop&q=80',
            'ca-rong',
            'Dòng phong thủy cao cấp, vảy ánh kim, mang tài lộc cho gia chủ.',
            'Hot'),
          ('Cá Dĩa Red Melon', 1500000,
            'https://images.unsplash.com/photo-1520637836862-4d197d17c93a?w=800&h=800&fit=crop&q=80',
            'ca-dia',
            'Cá Dĩa màu đỏ rực, khỏe mạnh, phù hợp bể thủy sinh.',
            'New'),
          ('Cá Koi Nhật Size 30cm', 3000000,
            'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=800&fit=crop&q=80',
            'ca-koi',
            'Koi Nhật chuẩn form, màu sắc đẹp, thích hợp hồ sân vườn.',
            'Sale'),
          ('Combo cây thủy sinh cơ bản', 500000,
            'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=800&fit=crop&q=80',
            'cay-thuy-sinh',
            'Combo cây thủy sinh dễ trồng: trân châu, ráy, dương xỉ.',
            NULL);`
      );
    }

    const [blogCountRows] = await conn.query(`SELECT COUNT(*) as cnt FROM blog_posts`);
    const blogCnt = (blogCountRows as { cnt: number }[])[0]?.cnt as number;

    if (!blogCnt) {
      console.log('Seeding blog_posts data...');
      await conn.query(
        `INSERT INTO blog_posts (title, excerpt, content, tag) VALUES
          ('Cách setup bể thủy sinh tối giản',
            'Hướng dẫn từng bước để có bể xanh, sạch, đẹp.',
            'Nội dung chi tiết bài viết hướng dẫn setup bể thủy sinh tối giản...',
            'Hướng dẫn'),
          ('5 lưu ý khi nuôi cá Rồng trong nhà phố',
            'Cá Rồng cần không gian, lọc và chế độ chăm sóc đặc biệt.',
            'Nội dung chi tiết về cách nuôi cá Rồng trong nhà phố...',
            'Cá Rồng');`
      );
    }

    const [pagesCountRows] = await conn.query(`SELECT COUNT(*) as cnt FROM pages`);
    const pagesCnt = (pagesCountRows as { cnt: number }[])[0]?.cnt as number;

    if (!pagesCnt) {
      await conn.query(
        `INSERT INTO pages (type, title, body, sort_order) VALUES
          ('care', 'Chăm sóc cá Rồng',
           'Bể ≥ 200cm, pH 6.5-7.5, nhiệt độ 26-30°C, lọc mạnh, thay nước đều.',
           1),
          ('care', 'Chăm sóc cá Dĩa',
           'Bể 100cm, nước mềm, nhiệt 28-30°C, thay nước 30-50% mỗi ngày hoặc cách ngày.',
           2),
          ('warranty', 'Chính sách bảo hành cá cảnh',
           'Bảo hành 7 ngày cho cá chết do vận chuyển, cung cấp video trong 24h.',
           1),
          ('shipping', 'Vận chuyển toàn quốc',
           'Miễn phí đơn từ 500.000đ, giao hàng 2-5 ngày làm việc.',
           1),
          ('shipping', 'Đóng gói an toàn',
           'Đóng gói túi oxy, hộp cách nhiệt, tem “Hàng sống”.',
           2);`
      );
    }

    const [contactCountRows] = await conn.query(`SELECT COUNT(*) as cnt FROM contact_info`);
    const contactCnt = (contactCountRows as { cnt: number }[])[0]?.cnt as number;

    if (!contactCnt) {
      console.log('Seeding contact_info data...');
      await conn.query(
        `INSERT INTO contact_info (phone, hotline, email, address, hours) VALUES
          ('0909 123 456', '1900 1234', 'aquariumshop@gmail.com',
           '123 Đường ABC, Quận 1, TP.HCM', 'Thứ 2 - Chủ nhật: 8:00 - 20:00');`
      );
    }

    const [userCountRows] = await conn.query(`SELECT COUNT(*) as cnt FROM users`);
    const userCnt = (userCountRows as { cnt: number }[])[0]?.cnt as number;

    if (!userCnt) {
      console.log('Seeding admin user...');
      // Default password: admin123 (hashed with bcrypt)
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await conn.query(
        `INSERT INTO users (username, password, role) VALUES
          ('admin', ?, 'admin')
        ON DUPLICATE KEY UPDATE password = VALUES(password);`,
        [hashedPassword]
      );
    }
    
    console.log('Database initialization completed successfully!');
  } catch (error) {
    console.error('Error during database initialization:', error);
    throw error;
  } finally {
    conn.release();
  }
}

export async function ensureDb() {
  if (!initPromise) {
    initPromise = initializeDatabase();
  }
  return initPromise;
}

export async function query<T = unknown>(sql: string, params: unknown[] = []) {
  await ensureDb();
  const [rows] = await pool.execute(sql, params);
  return rows as T;
}

