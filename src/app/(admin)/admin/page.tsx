'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Save,
  RotateCcw,
  Pencil,
  Plus,
  Trash2,
  LogOut,
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useSiteConfig } from '@/app/store/siteConfigStore';
import { defaultSiteConfig } from '@/data/siteConfig';
import {
  CmsBlog,
  CmsCategory,
  CmsContact,
  CmsProduct,
  CmsSection,
  useCmsStore,
} from '@/app/store/cmsStore';
import AdminNav from '@/components/admin/AdminNav';
import FormInput from '@/components/admin/FormInput';
import FormSelect from '@/components/admin/FormSelect';
import ActionButton from '@/components/admin/ActionButton';
import { DbProduct, DbCategory, DbOrder, DbOrderItem } from '@/types/database';

type TabKey =
  | 'brand'
  | 'products'
  | 'blogs'
  | 'categories'
  | 'care'
  | 'contact'
  | 'warranty'
  | 'shipping'
  | 'orders';

export default function AdminPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Check authentication
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/admin/auth/me');
        if (response.ok) {
          setIsAuthenticated(true);
        } else {
          router.push('/admin/login');
        }
      } catch (error) {
        router.push('/admin/login');
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, [router]);

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/auth/logout', { method: 'POST' });
    } catch (error) {
      console.error('Logout error:', error);
    }
    router.push('/admin/login');
    router.refresh();
  };

  const { config, updateConfig, resetConfig } = useSiteConfig();
  const {
    products: storeProducts,
    blogs,
    categories,
    careGuides,
    contact,
    warranty,
    shipping,
    upsertProduct,
    deleteProduct,
    upsertBlog,
    deleteBlog,
    upsertCategory,
    deleteCategory,
    setProducts,
    setCareGuides,
    setContact,
    setWarranty,
    setShipping,
  } = useCmsStore();
  
  const [products, setProductsState] = useState<CmsProduct[]>(storeProducts);
  const [categoriesState, setCategoriesState] = useState<CmsCategory[]>(categories);
  const [activeTab, setActiveTab] = useState<TabKey>('brand');
  const [orders, setOrders] = useState<(DbOrder & { items: DbOrderItem[] })[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  
  // Load products from API on mount
  useEffect(() => {
    if (!isAuthenticated) return;
    const loadProducts = async () => {
      try {
        const res = await fetch('/api/admin/products');
        if (res.ok) {
          const data = await res.json() as DbProduct[];
          const mapped = data.map((row) => ({
            id: String(row.id),
            name: row.name,
            price: Number(row.price),
            image: row.image || '',
            category: row.category || '',
            description: row.description || '',
            badge: row.badge || undefined,
          }));
          setProductsState(mapped);
          setProducts(mapped);
        }
      } catch (error) {
        console.error('Failed to load products:', error);
      }
    };
    loadProducts();
  }, [setProducts, isAuthenticated]);

  // Load categories from API on mount
  useEffect(() => {
    if (!isAuthenticated) return;
    const loadCategories = async () => {
      try {
        const res = await fetch('/api/admin/categories');
        if (res.ok) {
          const data = await res.json() as DbCategory[];
          const mapped = data.map((row) => ({
            id: String(row.id),
            name: row.name,
            slug: row.slug,
          }));
          setCategoriesState(mapped);
        }
      } catch (error) {
        console.error('Failed to load categories:', error);
      }
    };
    loadCategories();
  }, [isAuthenticated]);

  // Load orders from API
  useEffect(() => {
    if (!isAuthenticated || activeTab !== 'orders') return;
    const loadOrders = async () => {
      setLoadingOrders(true);
      try {
        const res = await fetch('/api/orders');
        if (res.ok) {
          const data = await res.json() as (DbOrder & { items: DbOrderItem[] })[];
          setOrders(data);
        }
      } catch (error) {
        console.error('Failed to load orders:', error);
        toast.error('Lỗi khi tải đơn hàng');
      } finally {
        setLoadingOrders(false);
      }
    };
    loadOrders();
  }, [isAuthenticated, activeTab]);

  const [localConfig, setLocalConfig] = useState(config);
  const [productForm, setProductForm] = useState<CmsProduct>({
    id: '',
    name: '',
    price: 0,
    image: '',
    category: '',
    description: '',
    badge: undefined,
  });
  const [blogForm, setBlogForm] = useState<CmsBlog>({ id: '', title: '', excerpt: '', tag: '' });
  const [categoryForm, setCategoryForm] = useState<CmsCategory>({ id: '', name: '', slug: '' });
  const [contactForm, setContactForm] = useState<CmsContact>(contact);
  const [careList, setCareList] = useState<CmsSection[]>(careGuides);
  const [warrantyList, setWarrantyList] = useState<CmsSection[]>(warranty);
  const [shippingList, setShippingList] = useState<CmsSection[]>(shipping);

  // Sync external store -> local form
  useEffect(() => setLocalConfig(config), [config]);
  useEffect(() => setContactForm(contact), [contact]);
  useEffect(() => setCareList(careGuides), [careGuides]);
  useEffect(() => setWarrantyList(warranty), [warranty]);
  useEffect(() => setShippingList(shipping), [shipping]);

  const handleSaveBrand = () => {
    updateConfig(localConfig);
    toast.success('Đã lưu cấu hình thương hiệu');
  };

  const handleResetBrand = () => {
    setLocalConfig(defaultSiteConfig);
    resetConfig();
    toast.success('Đã khôi phục mặc định');
  };

  const submitProduct = async () => {
    if (!productForm.name.trim()) {
      toast.error('Nhập tên sản phẩm');
      return;
    }
    if (!productForm.category) {
      toast.error('Chọn danh mục sản phẩm');
      return;
    }
    try {
      const payload: Partial<DbProduct> & { id?: number | string } = {
        name: productForm.name,
        price: productForm.price,
        image: productForm.image,
        category: productForm.category,
        description: productForm.description,
        badge: productForm.badge || null,
      };
      if (productForm.id.trim()) {
        payload.id = parseInt(productForm.id, 10) || productForm.id;
      }
      
      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || 'Lỗi khi lưu sản phẩm');
      }
      
      toast.success('Đã lưu sản phẩm');
      setProductForm({ id: '', name: '', price: 0, image: '', category: '', description: '', badge: undefined });
      const productsRes = await fetch('/api/admin/products');
      if (productsRes.ok) {
        const data = await productsRes.json() as DbProduct[];
        const mapped = data.map((row) => ({
          id: String(row.id),
          name: row.name,
          price: Number(row.price),
          image: row.image || '',
          category: row.category || '',
          description: row.description || '',
          badge: row.badge || undefined,
        }));
        setProductsState(mapped);
        setProducts(mapped);
      }
    } catch (error) {
      console.error(error);
      toast.error(error instanceof Error ? error.message : 'Lỗi khi lưu sản phẩm');
    }
  };

  const submitBlog = () => {
    if (!blogForm.title.trim()) {
      toast.error('Nhập tiêu đề bài viết');
      return;
    }
    upsertBlog(blogForm);
    toast.success('Đã lưu bài viết');
    setBlogForm({ id: '', title: '', excerpt: '', tag: '' });
  };

  const submitCategory = async () => {
    if (!categoryForm.slug.trim()) {
      toast.error('Nhập slug danh mục');
      return;
    }
    if (!categoryForm.name.trim()) {
      toast.error('Nhập tên danh mục');
      return;
    }
    try {
      const payload: Partial<DbCategory> & { id?: number | string } = {
        name: categoryForm.name,
        slug: categoryForm.slug,
      };
      if (categoryForm.id.trim()) {
        payload.id = parseInt(categoryForm.id, 10) || categoryForm.id;
      }
      
      const res = await fetch('/api/admin/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || 'Lỗi khi lưu danh mục');
      }
      
      toast.success('Đã lưu danh mục');
      setCategoryForm({ id: '', name: '', slug: '' });
      const categoriesRes = await fetch('/api/admin/categories');
      if (categoriesRes.ok) {
        const data = await categoriesRes.json() as DbCategory[];
        const mapped = data.map((row) => ({
          id: String(row.id),
          name: row.name,
          slug: row.slug,
        }));
        setCategoriesState(mapped);
      }
    } catch (error) {
      console.error(error);
      toast.error(error instanceof Error ? error.message : 'Lỗi khi lưu danh mục');
    }
  };

  const saveCare = () => {
    setCareGuides(careList);
    toast.success('Đã lưu nội dung hướng dẫn');
  };

  const saveContact = () => {
    setContact(contactForm);
    toast.success('Đã lưu liên hệ');
  };

  const saveWarranty = () => {
    setWarranty(warrantyList);
    toast.success('Đã lưu chính sách bảo hành');
  };

  const saveShipping = () => {
    setShipping(shippingList);
    toast.success('Đã lưu thông tin vận chuyển');
  };

  const renderBrand = () => (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Thương hiệu & màu sắc</h2>
          <p className="text-sm text-slate-500">Quản lý header, footer, màu chủ đạo và màu nhấn.</p>
        </div>
        <div className="flex gap-3">
          <ActionButton onClick={handleResetBrand} variant="secondary" icon={<RotateCcw className="h-4 w-4" />}>
            Khôi phục
          </ActionButton>
          <ActionButton onClick={handleSaveBrand} variant="primary" icon={<Save className="h-4 w-4" />}>
            Lưu
          </ActionButton>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Tên thương hiệu</label>
          <input
            type="text"
            value={localConfig.brandName}
            onChange={(e) => setLocalConfig((prev) => ({ ...prev, brandName: e.target.value }))}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900/50"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Tagline</label>
          <input
            type="text"
            value={localConfig.brandTagline}
            onChange={(e) => setLocalConfig((prev) => ({ ...prev, brandTagline: e.target.value }))}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900/50"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Màu chủ đạo (hex)</label>
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={localConfig.primaryColor}
              onChange={(e) => setLocalConfig((prev) => ({ ...prev, primaryColor: e.target.value }))}
              className="h-10 w-10 cursor-pointer rounded border border-slate-300 bg-transparent p-1"
            />
            <input
              type="text"
              value={localConfig.primaryColor}
              onChange={(e) => setLocalConfig((prev) => ({ ...prev, primaryColor: e.target.value }))}
              className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900/50"
            />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Màu nhấn (hex)</label>
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={localConfig.accentColor}
              onChange={(e) => setLocalConfig((prev) => ({ ...prev, accentColor: e.target.value }))}
              className="h-10 w-10 cursor-pointer rounded border border-slate-300 bg-transparent p-1"
            />
            <input
              type="text"
              value={localConfig.accentColor}
              onChange={(e) => setLocalConfig((prev) => ({ ...prev, accentColor: e.target.value }))}
              className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900/50"
            />
          </div>
        </div>
      </div>

      <div className="mt-4">
        <label className="mb-1 block text-sm font-medium text-slate-700">Mô tả ngắn ở footer</label>
        <textarea
          rows={3}
          value={localConfig.footerAbout}
          onChange={(e) => setLocalConfig((prev) => ({ ...prev, footerAbout: e.target.value }))}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900/50"
        />
      </div>
    </div>
  );

  const renderProducts = () => (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-900">Sản phẩm</h2>
        <div className="flex gap-2">
          <ActionButton
            onClick={() => setProductForm({ id: '', name: '', price: 0, image: '', category: '', description: '', badge: undefined })}
            variant="secondary"
            icon={<Plus className="h-4 w-4" />}
          >
            Thêm mới
          </ActionButton>
          <ActionButton onClick={submitProduct} variant="primary" icon={<Save className="h-4 w-4" />}>
            Lưu
          </ActionButton>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        <div className="space-y-3">
          {productForm.id && (
            <FormInput
              label="ID sản phẩm (tự động tạo)"
              value={productForm.id}
              onChange={() => {}}
              readOnly
            />
          )}
          <FormInput
            placeholder="Tên sản phẩm"
            value={productForm.name}
            onChange={(value) => setProductForm((p) => ({ ...p, name: value }))}
          />
          <FormInput
            placeholder="Giá (đ)"
            type="number"
            value={productForm.price}
            onChange={(value) => setProductForm((p) => ({ ...p, price: Number(value) }))}
          />
          <FormInput
            placeholder="Link ảnh"
            value={productForm.image}
            onChange={(value) => setProductForm((p) => ({ ...p, image: value }))}
          />
          <FormSelect
            label="Danh mục"
            value={productForm.category}
            onChange={(value) => setProductForm((p) => ({ ...p, category: value }))}
            options={categoriesState.map((cat) => ({ value: cat.slug, label: cat.name }))}
            placeholder="Chọn danh mục..."
          />
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Badge (tùy chọn)</label>
            <select
              value={productForm.badge || ''}
              onChange={(e) => setProductForm((p) => ({ ...p, badge: (e.target.value as 'Hot' | 'New' | 'Sale') || undefined }))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900/50"
            >
              <option value="">Không có</option>
              <option value="Hot">Hot</option>
              <option value="New">New</option>
              <option value="Sale">Sale</option>
            </select>
          </div>
          <textarea
            placeholder="Mô tả ngắn"
            rows={3}
            value={productForm.description}
            onChange={(e) => setProductForm((p) => ({ ...p, description: e.target.value }))}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900/50"
          />
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 max-h-[420px] overflow-auto">
          {products.length === 0 && <p className="text-sm text-slate-500">Chưa có sản phẩm.</p>}
          <div className="space-y-2">
            {products.map((p) => (
              <div key={p.id} className="rounded-lg border border-slate-200 bg-white p-3 flex items-start justify-between gap-3">
                <div className="text-sm">
                  <p className="font-semibold text-slate-900">{p.name}</p>
                  <p className="text-slate-500">{p.category}</p>
                  <p className="text-slate-700 font-semibold">{p.price.toLocaleString('vi-VN')} ₫</p>
                </div>
                <div className="flex gap-2">
                  <ActionButton
                    onClick={() => setProductForm(p)}
                    variant="secondary"
                    icon={<Pencil className="h-3 w-3" />}
                    className="text-xs px-2 py-1"
                  >
                    Sửa
                  </ActionButton>
                  <ActionButton
                    onClick={async () => {
                      if (confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
                        try {
                          const res = await fetch(`/api/admin/products?id=${p.id}`, { method: 'DELETE' });
                          if (res.ok) {
                            toast.success('Đã xóa sản phẩm');
                            const productsRes = await fetch('/api/admin/products');
                            if (productsRes.ok) {
                              const data = await productsRes.json() as DbProduct[];
                              const mapped = data.map((row) => ({
                                id: String(row.id),
                                name: row.name,
                                price: Number(row.price),
                                image: row.image || '',
                                category: row.category || '',
                                description: row.description || '',
                                badge: row.badge || undefined,
                              }));
                              setProductsState(mapped);
                              setProducts(mapped);
                            }
                          } else {
                            throw new Error('Lỗi khi xóa');
                          }
                        } catch (error) {
                          toast.error('Lỗi khi xóa sản phẩm');
                        }
                      }
                    }}
                    variant="danger"
                    icon={<Trash2 className="h-3 w-3" />}
                    className="text-xs px-2 py-1"
                  >
                    Xóa
                  </ActionButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderBlogs = () => (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-900">Blog</h2>
        <div className="flex gap-2">
          <ActionButton
            onClick={() => setBlogForm({ id: '', title: '', excerpt: '', tag: '' })}
            variant="secondary"
            icon={<Plus className="h-4 w-4" />}
          >
            Thêm mới
          </ActionButton>
          <ActionButton onClick={submitBlog} variant="primary" icon={<Save className="h-4 w-4" />}>
            Lưu
          </ActionButton>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        <div className="space-y-3">
          {blogForm.id && (
            <FormInput
              label="ID bài viết (tự động tạo)"
              value={blogForm.id}
              onChange={() => {}}
              readOnly
            />
          )}
          <FormInput
            placeholder="Tiêu đề"
            value={blogForm.title}
            onChange={(value) => setBlogForm((p) => ({ ...p, title: value }))}
          />
          <FormInput
            placeholder="Thẻ/Tag (tùy chọn)"
            value={blogForm.tag || ''}
            onChange={(value) => setBlogForm((p) => ({ ...p, tag: value }))}
          />
          <textarea
            placeholder="Tóm tắt"
            rows={4}
            value={blogForm.excerpt}
            onChange={(e) => setBlogForm((p) => ({ ...p, excerpt: e.target.value }))}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900/50"
          />
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 max-h-[420px] overflow-auto">
          {blogs.length === 0 && <p className="text-sm text-slate-500">Chưa có bài viết.</p>}
          <div className="space-y-2">
            {blogs.map((b) => (
              <div key={b.id} className="rounded-lg border border-slate-200 bg-white p-3 flex items-start justify-between gap-3">
                <div className="text-sm">
                  <p className="font-semibold text-slate-900">{b.title}</p>
                  <p className="text-slate-500 text-xs">{b.tag}</p>
                  <p className="text-slate-600 line-clamp-2">{b.excerpt}</p>
                </div>
                <div className="flex gap-2">
                  <ActionButton
                    onClick={() => setBlogForm(b)}
                    variant="secondary"
                    icon={<Pencil className="h-3 w-3" />}
                    className="text-xs px-2 py-1"
                  >
                    Sửa
                  </ActionButton>
                  <ActionButton
                    onClick={() => deleteBlog(b.id)}
                    variant="danger"
                    icon={<Trash2 className="h-3 w-3" />}
                    className="text-xs px-2 py-1"
                  >
                    Xóa
                  </ActionButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderCategories = () => (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-900">Danh mục sản phẩm</h2>
        <div className="flex gap-2">
          <ActionButton
            onClick={() => setCategoryForm({ id: '', name: '', slug: '' })}
            variant="secondary"
            icon={<Plus className="h-4 w-4" />}
          >
            Thêm mới
          </ActionButton>
          <ActionButton onClick={submitCategory} variant="primary" icon={<Save className="h-4 w-4" />}>
            Lưu
          </ActionButton>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        <div className="space-y-3">
          {categoryForm.id && (
            <FormInput
              label="ID danh mục (tự động tạo)"
              value={categoryForm.id}
              onChange={() => {}}
              readOnly
            />
          )}
          <FormInput
            placeholder="Tên danh mục"
            value={categoryForm.name}
            onChange={(value) => setCategoryForm((p) => ({ ...p, name: value }))}
          />
          <FormInput
            placeholder="Slug (url)"
            value={categoryForm.slug}
            onChange={(value) => setCategoryForm((p) => ({ ...p, slug: value }))}
          />
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 max-h-[420px] overflow-auto">
          {categoriesState.length === 0 && <p className="text-sm text-slate-500">Chưa có danh mục.</p>}
          <div className="space-y-2">
            {categoriesState.map((c) => (
              <div key={c.id} className="rounded-lg border border-slate-200 bg-white p-3 flex items-start justify-between gap-3">
                <div className="text-sm">
                  <p className="font-semibold text-slate-900">{c.name}</p>
                  <p className="text-slate-500 text-xs">{c.slug}</p>
                </div>
                <div className="flex gap-2">
                  <ActionButton
                    onClick={() => setCategoryForm(c)}
                    variant="secondary"
                    icon={<Pencil className="h-3 w-3" />}
                    className="text-xs px-2 py-1"
                  >
                    Sửa
                  </ActionButton>
                  <ActionButton
                    onClick={async () => {
                      if (confirm('Bạn có chắc muốn xóa danh mục này?')) {
                        try {
                          const res = await fetch(`/api/admin/categories?id=${c.id}`, { method: 'DELETE' });
                          if (res.ok) {
                            toast.success('Đã xóa danh mục');
                            const categoriesRes = await fetch('/api/admin/categories');
                            if (categoriesRes.ok) {
                              const data = await categoriesRes.json() as DbCategory[];
                              const mapped = data.map((row) => ({
                                id: String(row.id),
                                name: row.name,
                                slug: row.slug,
                              }));
                              setCategoriesState(mapped);
                            }
                          } else {
                            throw new Error('Lỗi khi xóa');
                          }
                        } catch (error) {
                          toast.error('Lỗi khi xóa danh mục');
                        }
                      }
                    }}
                    variant="danger"
                    icon={<Trash2 className="h-3 w-3" />}
                    className="text-xs px-2 py-1"
                  >
                    Xóa
                  </ActionButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderCare = () => (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Hướng dẫn chăm sóc</h2>
          <p className="text-sm text-slate-500">Danh sách mục hướng dẫn (tiêu đề + nội dung).</p>
        </div>
        <div className="flex gap-2">
          <ActionButton
            onClick={() => setCareList((prev) => [...prev, { id: `cg-${Date.now()}`, title: 'Tiêu đề mới', body: '' }])}
            variant="secondary"
            icon={<Plus className="h-4 w-4" />}
          >
            Thêm mục
          </ActionButton>
          <ActionButton onClick={saveCare} variant="primary" icon={<Save className="h-4 w-4" />}>
            Lưu
          </ActionButton>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        {careList.map((item, idx) => (
          <div key={item.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs text-slate-500">#{idx + 1}</p>
              <ActionButton
                onClick={() => setCareList((prev) => prev.filter((x) => x.id !== item.id))}
                variant="danger"
                icon={<Trash2 className="h-3 w-3" />}
                className="text-xs px-2 py-1"
              >
                Xóa
              </ActionButton>
            </div>
            <input
              value={item.title}
              onChange={(e) =>
                setCareList((prev) =>
                  prev.map((x) => (x.id === item.id ? { ...x, title: e.target.value } : x))
                )
              }
              className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900/50"
            />
            <textarea
              value={item.body}
              onChange={(e) =>
                setCareList((prev) =>
                  prev.map((x) => (x.id === item.id ? { ...x, body: e.target.value } : x))
                )
              }
              rows={3}
              className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900/50"
              placeholder="Nội dung hướng dẫn"
            />
          </div>
        ))}
      </div>
    </div>
  );

  const renderContact = () => (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Liên hệ</h2>
          <p className="text-sm text-slate-500">Thông tin hotline, email, địa chỉ, giờ làm việc.</p>
        </div>
        <ActionButton onClick={saveContact} variant="primary" icon={<Save className="h-4 w-4" />}>
          Lưu
        </ActionButton>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        <FormInput
          placeholder="Hotline"
          value={contactForm.hotline}
          onChange={(value) => setContactForm((p) => ({ ...p, hotline: value }))}
        />
        <FormInput
          placeholder="Số điện thoại"
          value={contactForm.phone}
          onChange={(value) => setContactForm((p) => ({ ...p, phone: value }))}
        />
        <FormInput
          placeholder="Email"
          type="email"
          value={contactForm.email}
          onChange={(value) => setContactForm((p) => ({ ...p, email: value }))}
        />
        <FormInput
          placeholder="Giờ làm việc"
          value={contactForm.hours}
          onChange={(value) => setContactForm((p) => ({ ...p, hours: value }))}
        />
        <div className="md:col-span-2">
          <FormInput
            placeholder="Địa chỉ"
            value={contactForm.address}
            onChange={(value) => setContactForm((p) => ({ ...p, address: value }))}
          />
        </div>
      </div>
    </div>
  );

  const renderOrders = () => (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Quản lý đơn hàng</h2>
          <p className="text-sm text-slate-500">Xem và quản lý các đơn hàng của khách hàng.</p>
        </div>
      </div>

      {loadingOrders ? (
        <div className="text-center py-12">
          <div className="w-8 h-8 border-4 border-slate-900 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm text-slate-500">Đang tải đơn hàng...</p>
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-slate-500">Chưa có đơn hàng nào.</p>
        </div>
      ) : (
        <div className="space-y-4 max-h-[600px] overflow-y-auto">
          {orders.map((order) => (
            <div key={order.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-semibold text-slate-900">#{order.order_code || order.id}</span>
                    <span className="text-xs text-slate-500">
                      {new Date(order.created_at).toLocaleString('vi-VN')}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                    <div>
                      <p className="text-slate-600 font-medium">{order.full_name}</p>
                      <p className="text-slate-500">{order.phone}</p>
                      {order.email && <p className="text-slate-500 text-xs">{order.email}</p>}
                    </div>
                    <div>
                      <p className="text-slate-600 text-xs">{order.address}</p>
                      {(order.city || order.district || order.ward) && (
                        <p className="text-slate-500 text-xs">
                          {[order.ward, order.district, order.city].filter(Boolean).join(', ')}
                        </p>
                      )}
                    </div>
                  </div>
                  {order.note && (
                    <p className="text-xs text-slate-500 mt-2 italic">Ghi chú: {order.note}</p>
                  )}
                </div>
                <div className="text-right ml-4">
                  <p className="text-lg font-bold text-slate-900">
                    {order.total.toLocaleString('vi-VN')} ₫
                  </p>
                  {order.payment_method && (
                    <p className="text-xs text-slate-500 mt-1">{order.payment_method}</p>
                  )}
                </div>
              </div>
              
              <div className="mt-3 pt-3 border-t border-slate-200">
                <p className="text-xs font-semibold text-slate-700 mb-2">Sản phẩm:</p>
                <div className="space-y-2">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-white rounded-lg p-2 text-sm">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.product_name || ''}
                          className="w-12 h-12 object-cover rounded"
                        />
                      )}
                      <div className="flex-1">
                        <p className="font-medium text-slate-900">{item.product_name}</p>
                        <p className="text-xs text-slate-500">
                          {item.price.toLocaleString('vi-VN')} ₫ × {item.quantity}
                        </p>
                      </div>
                      <p className="font-semibold text-slate-900">
                        {(item.price * item.quantity).toLocaleString('vi-VN')} ₫
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderSectionEditor = (
    title: string,
    description: string,
    list: CmsSection[],
    setList: (items: CmsSection[]) => void,
    onSave: () => void
  ) => (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
          <p className="text-sm text-slate-500">{description}</p>
        </div>
        <div className="flex gap-2">
          <ActionButton
            onClick={() => setList([...list, { id: `${Date.now()}`, title: 'Tiêu đề mới', body: '' }])}
            variant="secondary"
            icon={<Plus className="h-4 w-4" />}
          >
            Thêm mục
          </ActionButton>
          <ActionButton onClick={onSave} variant="primary" icon={<Save className="h-4 w-4" />}>
            Lưu
          </ActionButton>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        {list.map((item, idx) => (
          <div key={item.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs text-slate-500">#{idx + 1}</p>
              <ActionButton
                onClick={() => setList(list.filter((x) => x.id !== item.id))}
                variant="danger"
                icon={<Trash2 className="h-3 w-3" />}
                className="text-xs px-2 py-1"
              >
                Xóa
              </ActionButton>
            </div>
            <input
              value={item.title}
              onChange={(e) => setList(list.map((x) => (x.id === item.id ? { ...x, title: e.target.value } : x)))}
              className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900/50"
            />
            <textarea
              value={item.body}
              onChange={(e) => setList(list.map((x) => (x.id === item.id ? { ...x, body: e.target.value } : x)))}
              rows={3}
              className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900/50"
              placeholder="Nội dung"
            />
          </div>
        ))}
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'brand':
        return renderBrand();
      case 'products':
        return renderProducts();
      case 'blogs':
        return renderBlogs();
      case 'categories':
        return renderCategories();
      case 'orders':
        return renderOrders();
      case 'care':
        return renderCare();
      case 'contact':
        return renderContact();
      case 'warranty':
        return renderSectionEditor(
          'Chính sách bảo hành',
          'Quản lý các mục nội dung bảo hành.',
          warrantyList,
          setWarrantyList,
          saveWarranty
        );
      case 'shipping':
        return renderSectionEditor(
          'Vận chuyển toàn quốc',
          'Quản lý nội dung giao hàng và đóng gói.',
          shippingList,
          setShippingList,
          saveShipping
        );
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-900 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 content-max-width py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-slate-900">Trang Quản Trị</h1>
          <ActionButton onClick={handleLogout} variant="secondary" icon={<LogOut className="h-4 w-4" />}>
            Đăng xuất
          </ActionButton>
        </div>
        <div className="flex flex-col gap-6 lg:flex-row">
          <AdminNav activeTab={activeTab} onTabChange={setActiveTab} />
          <div className="flex-1 space-y-6">{renderContent()}</div>
        </div>
      </div>
    </div>
  );
}

