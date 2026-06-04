import { useParams } from 'react-router-dom';

function Product() {
  // Lấy tham số :id của thiết bị công nghệ từ URL xuống
  const { id } = useParams();

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ color: '#1a1a1a' }}>TechZone - Chi Tiết Sản Phẩm</h2>
      <p style={{ fontSize: '16px' }}>
        Bạn đang xem thông số kỹ thuật của thiết bị có mã ID: <strong style={{ color: '#ff4a4a', fontSize: '18px' }}>{id}</strong>
      </p>
    </div>
  );
}

export default Product;