import { useEffect, useState } from 'react';
import API from '../../api/axios';

export default function AdminProducts() {
  const [products,   setProducts]   = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ name:'', description:'', price:'', stock:'', imageUrl:'', categoryId:'' });

  const fetchProducts = () => API.get('/products').then(res => setProducts(res.data));

  useEffect(() => {
    fetchProducts();
    API.get('/categories').then(res => setCategories(res.data));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleAdd = async () => {
    try {
      await API.post('/products/admin/add', {
        ...form,
        price: parseFloat(form.price),
        stock: parseInt(form.stock),
        categoryId: parseInt(form.categoryId),
      });
      alert('Product added!');
      setForm({ name:'', description:'', price:'', stock:'', imageUrl:'', categoryId:'' });
      fetchProducts();
    } catch {
      alert('Failed to add product');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this product?')) {
      await API.delete(`/products/admin/${id}`);
      fetchProducts();
    }
  };

  return (
    <div>
      <h2>Admin — Manage Products</h2>

      {/* Add Product Form */}
      <div style={styles.form}>
        <h3>Add New Product</h3>
        <div style={styles.grid}>
          <input style={styles.input} name="name"        placeholder="Product Name"   value={form.name}        onChange={handleChange} />
          <input style={styles.input} name="price"       placeholder="Price"    type="number" value={form.price}       onChange={handleChange} />
          <input style={styles.input} name="stock"       placeholder="Stock"    type="number" value={form.stock}       onChange={handleChange} />
          <input style={styles.input} name="imageUrl"    placeholder="Image URL"      value={form.imageUrl}    onChange={handleChange} />
          <select style={styles.input} name="categoryId" value={form.categoryId} onChange={handleChange}>
            <option value="">Select Category</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <textarea style={styles.textarea} name="description" placeholder="Description" value={form.description} onChange={handleChange} rows={3} />
        <button style={styles.addBtn} onClick={handleAdd}>Add Product</button>
      </div>

      {/* Product Table */}
      <table style={styles.table}>
        <thead>
          <tr style={styles.thead}>
            <th>ID</th><th>Name</th><th>Price</th><th>Stock</th><th>Category</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id} style={styles.trow}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>₹{p.price}</td>
              <td>{p.stock}</td>
              <td>{p.category?.name}</td>
              <td>
                <button style={styles.deleteBtn} onClick={() => handleDelete(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  form:      { background:'white', padding:'24px', borderRadius:'8px', boxShadow:'0 2px 8px rgba(0,0,0,0.1)', marginBottom:'24px' },
  grid:      { display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px', marginBottom:'12px' },
  input:     { padding:'8px 12px', border:'1px solid #ddd', borderRadius:'4px', fontSize:'14px' },
  textarea:  { width:'100%', padding:'8px 12px', border:'1px solid #ddd', borderRadius:'4px', fontSize:'14px', boxSizing:'border-box', marginBottom:'12px' },
  addBtn:    { padding:'10px 24px', background:'#1a1a2e', color:'white', border:'none', borderRadius:'4px', cursor:'pointer' },
  table:     { width:'100%', borderCollapse:'collapse', background:'white', borderRadius:'8px', overflow:'hidden', boxShadow:'0 2px 8px rgba(0,0,0,0.1)' },
  thead:     { background:'#1a1a2e', color:'white' },
  trow:      { borderBottom:'1px solid #eee' },
  deleteBtn: { background:'#e94560', color:'white', border:'none', padding:'4px 12px', borderRadius:'4px', cursor:'pointer' },
};