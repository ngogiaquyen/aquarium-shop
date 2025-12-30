// Database row types
export type DbProduct = {
  id: number;
  name: string;
  price: number;
  image: string | null;
  category: string | null;
  description: string | null;
  badge: 'Hot' | 'New' | 'Sale' | null;
};

export type DbCategory = {
  id: number;
  name: string;
  slug: string;
};

export type DbBlogPost = {
  id: number;
  title: string;
  excerpt: string | null;
  content: string | null;
  tag: string | null;
  created_at: Date | string;
};

export type DbPage = {
  id: number;
  type: 'care' | 'contact' | 'warranty' | 'shipping';
  title: string;
  body: string | null;
  sort_order: number;
};

export type DbContactInfo = {
  id: number;
  phone: string | null;
  hotline: string | null;
  email: string | null;
  address: string | null;
  hours: string | null;
};

export type DbOrder = {
  id: number;
  order_code: string | null;
  full_name: string;
  phone: string;
  email: string | null;
  address: string;
  city: string | null;
  district: string | null;
  ward: string | null;
  payment_method: string | null;
  note: string | null;
  total: number;
  created_at: Date | string;
};

export type DbOrderItem = {
  id: number;
  order_id: number;
  product_id: number | null;
  product_name: string | null;
  price: number;
  quantity: number;
  image: string | null;
};

export type DbUser = {
  id: number;
  username: string;
  password: string;
  role: 'admin' | 'user';
  created_at: Date | string;
};

export type QueryResult = {
  insertId?: number;
  affectedRows?: number;
};

