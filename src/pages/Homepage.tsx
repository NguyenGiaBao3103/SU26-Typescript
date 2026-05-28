import React from "react";

const Homepage = () => {
  return (
    <div className="bg-gray-50 min-h-screen text-gray-800 antialiased">
      <meta charSet="utf-8" />
      <meta content="width=device-width, initial-scale=1.0" name="viewport" />
      <title>LUXE RETAIL | V-Shop</title>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      <style dangerouslySetInnerHTML={{__html: "\n .material-symbols-outlined {\n font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;\n display: inline-block;\n line-height: 1;\n text-transform: none;\n letter-spacing: normal;\n word-wrap: normal;\n white-space: nowrap;\n direction: ltr;\n }\n body { font-family: 'Inter', sans-serif; }\n .glass-effect {\n backdrop-filter: blur(8px);\n background: rgba(255, 255, 255, 0.8);\n }\n " }} />

      {/* Hero Section - Giảm chiều cao từ 600px xuống 500px để gọn gàng hơn */}
      <header className="relative w-full h-[500px] overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1600")'}}>
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto h-full flex flex-col justify-center px-6 md:px-12 text-white">
          <span className="text-xs font-semibold tracking-widest text-indigo-400 uppercase mb-3">NEW COLLECTION 2024</span>
          {/* Hạ size chữ tiêu đề chính xuống text-3xl -> md:text-5xl */}
          <h1 className="text-3xl md:text-5xl font-bold mb-4 max-w-xl leading-tight tracking-tight">Nâng Tầm Phong Cách Sống Của Bạn</h1>
          <p className="text-sm md:text-base mb-6 max-w-md text-gray-200 font-light leading-relaxed">Khám phá bộ sưu tập mới nhất với sự kết hợp hoàn hảo giữa công nghệ hiện đại và thiết kế tinh tế.</p>
          {/* Nút bấm làm nhỏ lại vừa vặn (py-2.5 px-6) */}
          <div className="flex gap-3">
            <button className="bg-indigo-600 text-white font-medium text-sm px-7 py-2.5 rounded-full hover:bg-indigo-700 hover:scale-105 transition-all active:scale-95 shadow-md">
              Mua ngay
            </button>
            <button className="border border-white/80 text-white font-medium text-sm px-7 py-2.5 rounded-full hover:bg-white/10 transition-colors">
              Tìm hiểu thêm
            </button>
          </div>
        </div>
      </header>

      {/* Featured Categories - Giảm padding khoảng cách */}
      <section className="py-12 max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 tracking-tight">Danh Mục Nổi Bật</h2>
            <div className="w-8 h-0.5 bg-indigo-600 mt-1.5" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Category Card: Fashion */}
          <div className="group relative aspect-[4/5] overflow-hidden rounded-xl shadow-sm cursor-pointer">
            <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600" alt="Fashion" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:via-black/40 transition-colors" />
            <div className="absolute bottom-0 left-0 w-full p-5 text-white">
              <h3 className="text-lg font-semibold mb-1">Thời trang</h3>
              <p className="text-xs text-gray-200 opacity-90 font-light">Khám phá 500+ mẫu mới nhất</p>
            </div>
          </div>
          {/* Category Card: Electronics */}
          <div className="group relative aspect-[4/5] overflow-hidden rounded-xl shadow-sm cursor-pointer">
            <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://images.unsplash.com/photo-1588508065123-287b28e013da?q=80&w=600" alt="Electronics" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:via-black/40 transition-colors" />
            <div className="absolute bottom-0 left-0 w-full p-5 text-white">
              <h3 className="text-lg font-semibold mb-1">Điện tử</h3>
              <p className="text-xs text-gray-200 opacity-90 font-light">Công nghệ dẫn đầu xu hướng</p>
            </div>
          </div>
          {/* Category Card: Home */}
          <div className="group relative aspect-[4/5] overflow-hidden rounded-xl shadow-sm cursor-pointer">
            <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=600" alt="Home" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:via-black/40 transition-colors" />
            <div className="absolute bottom-0 left-0 w-full p-5 text-white">
              <h3 className="text-lg font-semibold mb-1">Gia dụng</h3>
              <p className="text-xs text-gray-200 opacity-90 font-light">Tiện nghi cho tổ ấm hiện đại</p>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="bg-white py-12 border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 tracking-tight">Sản Phẩm Bán Chạy</h2>
            <a className="text-sm text-indigo-600 font-medium hover:text-indigo-700 transition-colors" href="#">Xem tất cả</a>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {/* Product Card 1 */}
            <div className="bg-gray-50 border border-gray-100 rounded-xl overflow-hidden group hover:shadow-md hover:border-gray-200 transition-all duration-300">
              <div className="relative aspect-square overflow-hidden bg-gray-200">
                <img className="w-full h-full object-cover group-hover:scale-102 transition-transform" src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=500" alt="Smartwatch" />
                <span className="absolute top-2.5 left-2.5 bg-red-500 text-white px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm">-20%</span>
              </div>
              <div className="p-4">
                <p className="text-[10px] font-semibold text-indigo-600 uppercase tracking-widest mb-1">Phụ kiện</p>
                <h4 className="text-sm font-medium text-gray-800 mb-2 line-clamp-1 group-hover:text-indigo-600 transition-colors">Smartwatch Series V</h4>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-gray-900">3.500.000đ</p>
                    <p className="text-xs line-through text-gray-400">4.200.000đ</p>
                  </div>
                  <button className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all shadow-sm cursor-pointer">
                    <span className="material-symbols-outlined text-sm" data-icon="add_shopping_cart">add_shopping_cart</span>
                  </button>
                </div>
              </div>
            </div>
            {/* Product Card 2 */}
            <div className="bg-gray-50 border border-gray-100 rounded-xl overflow-hidden group hover:shadow-md hover:border-gray-200 transition-all duration-300">
              <div className="relative aspect-square overflow-hidden bg-gray-200">
                <img className="w-full h-full object-cover group-hover:scale-102 transition-transform" src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=500" alt="Headphones" />
                <span className="absolute top-2.5 left-2.5 bg-indigo-600 text-white px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm">NEW</span>
              </div>
              <div className="p-4">
                <p className="text-[10px] font-semibold text-indigo-600 uppercase tracking-widest mb-1">Âm thanh</p>
                <h4 className="text-sm font-medium text-gray-800 mb-2 line-clamp-1 group-hover:text-indigo-600 transition-colors">Tai nghe Luxe Bass Pro</h4>
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold text-gray-900">5.200.000đ</p>
                  <button className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all shadow-sm cursor-pointer">
                    <span className="material-symbols-outlined text-sm" data-icon="add_shopping_cart">add_shopping_cart</span>
                  </button>
                </div>
              </div>
            </div>
            {/* Product Card 3 */}
            <div className="bg-gray-50 border border-gray-100 rounded-xl overflow-hidden group hover:shadow-md hover:border-gray-200 transition-all duration-300">
              <div className="relative aspect-square overflow-hidden bg-gray-200">
                <img className="w-full h-full object-cover group-hover:scale-102 transition-transform" src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=500" alt="Shoes" />
              </div>
              <div className="p-4">
                <p className="text-[10px] font-semibold text-indigo-600 uppercase tracking-widest mb-1">Thời trang</p>
                <h4 className="text-sm font-medium text-gray-800 mb-2 line-clamp-1 group-hover:text-indigo-600 transition-colors">Giày Chạy Bộ V-Speed</h4>
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold text-gray-900">2.150.000đ</p>
                  <button className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all shadow-sm cursor-pointer">
                    <span className="material-symbols-outlined text-sm" data-icon="add_shopping_cart">add_shopping_cart</span>
                  </button>
                </div>
              </div>
            </div>
            {/* Product Card 4 */}
            <div className="bg-gray-50 border border-gray-100 rounded-xl overflow-hidden group hover:shadow-md hover:border-gray-200 transition-all duration-300">
              <div className="relative aspect-square overflow-hidden bg-gray-200">
                <img className="w-full h-full object-cover group-hover:scale-102 transition-transform" src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=500" alt="Glasses" />
              </div>
              <div className="p-4">
                <p className="text-[10px] font-semibold text-indigo-600 uppercase tracking-widest mb-1">Phụ kiện</p>
                <h4 className="text-sm font-medium text-gray-800 mb-2 line-clamp-1 group-hover:text-indigo-600 transition-colors">Kính mát Urban Classic</h4>
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold text-gray-900">1.850.000đ</p>
                  <button className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all shadow-sm cursor-pointer">
                    <span className="material-symbols-outlined text-sm" data-icon="add_shopping_cart">add_shopping_cart</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section - Tinh giản kích thước form nhập liệu */}
      <section className="py-14 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-xl md:text-2xl font-bold mb-2 tracking-tight">Nhận Ưu Đãi Đặc Biệt</h2>
          <p className="text-xs md:text-sm mb-6 opacity-70 max-w-lg mx-auto font-light leading-relaxed">Đăng ký ngay để nhận thông báo về bộ sưu tập mới và các chương trình khuyến mãi độc quyền lên đến 30%.</p>
          <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-2">
            <input className="flex-1 bg-white/10 border border-white/10 rounded-full px-5 py-2 text-sm text-white focus:ring-2 focus:ring-indigo-500 placeholder:text-white/40 outline-none transition-all" placeholder="Địa chỉ email của bạn" type="email" />
            <button className="bg-indigo-600 text-white font-medium text-xs px-6 py-2.5 rounded-full hover:bg-indigo-700 active:scale-95 transition-all cursor-pointer whitespace-nowrap" type="submit">
              Đăng ký ngay
            </button>
          </form>
          <p className="mt-3 text-[10px] opacity-40 font-light">Chúng tôi cam kết bảo mật thông tin của bạn.</p>
        </div>
      </section>
    </div>
  );
};

export default Homepage;