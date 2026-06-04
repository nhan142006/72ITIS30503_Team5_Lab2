import { useParams } from 'react-router-dom';

function Category() {
  // Lấy tham số :slug từ URL xuống (ví dụ: laptop-gaming)
  const { slug } = useParams();

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ color: '#1a1a1a' }}>TechZone - Trang Danh Mục Sản Phẩm</h2>
      <p style={{ fontSize: '16px' }}>
        Hệ thống đang lọc các sản phẩm thuộc danh mục: <strong style={{ color: '#ff4a4a', fontSize: '18px' }}>{slug}</strong>
      </p>
    </div>
  );
}

export default Category;