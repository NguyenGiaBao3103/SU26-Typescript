import React from 'react'

const Productlist = () => {
  return (
    <div className="bg-gray-50 min-h-screen text-gray-800 antialiased">
      <style dangerouslySetInnerHTML={{__html: "\n .material-symbols-outlined {\n font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 20;\n vertical-align: middle;\n }\n .fill-icon {\n font-variation-settings: 'FILL' 1;\n }\n input[type=\"range\"]::-webkit-slider-thumb {\n -webkit-appearance: none;\n height: 14px;\n width: 14px;\n border-radius: 50%;\n background: #4f46e5;\n cursor: pointer;\n margin-top: -5px;\n }\n input[type=\"range\"]::-webkit-slider-runnable-track {\n width: 100%;\n height: 4px;\n cursor: pointer;\n background: #e5e7eb;\n border-radius: 2px;\n }\n " }} />

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        
        {/* Breadcrumbs (Thanh điều hướng phụ nhỏ gọn) */}
        <nav className="flex items-center gap-1 text-gray-400 text-xs mb-6">
          <a className="hover:text-indigo-600 transition-colors" href="#">Trang chủ</a>
          <span className="material-symbols-outlined text-sm">chevron_right</span>
          <span className="text-gray-700 font-medium">Sản phẩm</span>
        </nav>

        <div className="flex flex-col md:flex-row gap-8">
          
          {/* LEFT SIDEBAR: FILTERS */}
          <aside className="w-full md:w-1/4 flex flex-col gap-6 bg-white p-5 rounded-2xl border border-gray-100 h-fit shadow-sm">
            
            {/* Filter: Categories */}
            <section>
              <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-3">Danh mục</h3>
              <div className="flex flex-col gap-2.5">
                <label className="flex items-center gap-2.5 cursor-pointer group">
                  <input defaultChecked className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500/20 h-4 w-4 cursor-pointer" type="checkbox" />
                  <span className="text-sm text-gray-600 group-hover:text-indigo-600 transition-colors">Trang phục</span>
                </label>
                <label className="flex items-center gap-2.5 cursor-pointer group">
                  <input className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500/20 h-4 w-4 cursor-pointer" type="checkbox" />
                  <span className="text-sm text-gray-600 group-hover:text-indigo-600 transition-colors">Điện tử</span>
                </label>
                <label className="flex items-center gap-2.5 cursor-pointer group">
                  <input className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500/20 h-4 w-4 cursor-pointer" type="checkbox" />
                  <span className="text-sm text-gray-600 group-hover:text-indigo-600 transition-colors">Gia dụng</span>
                </label>
              </div>
            </section>

            <hr className="border-gray-100" />

            {/* Filter: Price Range */}
            <section>
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Khoảng giá</h3>
              <input className="w-full appearance-none h-1 bg-gray-200 rounded-lg cursor-pointer accent-indigo-600 outline-none" max={1000} min={0} type="range" defaultValue={500} />
              <div className="flex justify-between mt-2 text-xs text-gray-500">
                <span>$0</span>
                <span className="font-semibold text-indigo-600">$1,000+</span>
              </div>
            </section>

            <hr className="border-gray-100" />

            {/* Filter: Colors */}
            <section>
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Màu sắc</h3>
              <div className="flex flex-wrap gap-2">
                <button className="w-6 h-6 rounded-full bg-slate-900 border border-gray-200 ring-2 ring-transparent hover:ring-indigo-500 transition-all cursor-pointer" />
                <button className="w-6 h-6 rounded-full bg-white border border-gray-300 ring-2 ring-transparent hover:ring-indigo-500 transition-all cursor-pointer" />
                <button className="w-6 h-6 rounded-full bg-indigo-600 border border-gray-200 ring-2 ring-transparent hover:ring-indigo-400 transition-all cursor-pointer" />
                <button className="w-6 h-6 rounded-full bg-blue-500 border border-gray-200 ring-2 ring-transparent hover:ring-indigo-500 transition-all cursor-pointer" />
                <button className="w-6 h-6 rounded-full bg-emerald-500 border border-gray-200 ring-2 ring-transparent hover:ring-indigo-500 transition-all cursor-pointer" />
              </div>
            </section>

            <hr className="border-gray-100" />

            {/* Filter: Size */}
            <section>
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Kích cỡ</h3>
              <div className="grid grid-cols-3 gap-1.5">
                <button className="border border-gray-200 py-1 text-xs font-medium hover:border-indigo-600 hover:text-indigo-600 transition-all rounded-lg bg-gray-50/50 cursor-pointer">XS</button>
                <button className="border border-indigo-600 bg-indigo-600 text-white py-1 text-xs font-medium rounded-xl shadow-sm cursor-pointer">S</button>
                <button className="border border-gray-200 py-1 text-xs font-medium hover:border-indigo-600 hover:text-indigo-600 transition-all rounded-lg bg-gray-50/50 cursor-pointer">M</button>
                <button className="border border-gray-200 py-1 text-xs font-medium hover:border-indigo-600 hover:text-indigo-600 transition-all rounded-lg bg-gray-50/50 cursor-pointer">L</button>
                <button className="border border-gray-200 py-1 text-xs font-medium hover:border-indigo-600 hover:text-indigo-600 transition-all rounded-lg bg-gray-50/50 cursor-pointer">XL</button>
                <button className="border border-gray-200 py-1 text-xs font-medium hover:border-indigo-600 hover:text-indigo-600 transition-all rounded-lg bg-gray-50/50 cursor-pointer">XXL</button>
              </div>
            </section>
          </aside>

          {/* RIGHT MAIN CONTENT: PRODUCTS GRID */}
          <div className="w-full md:w-3/4">
            
            {/* Grid Header & Sort */}
            <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">Tất cả sản phẩm</h1>
                <p className="text-xs text-gray-500 mt-0.5">Hiển thị 120 sản phẩm</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider whitespace-nowrap">Sắp xếp</span>
                <select className="bg-white border border-gray-200 text-xs rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 py-1.5 pl-3 pr-8 outline-none min-w-[160px] text-gray-700 font-medium cursor-pointer shadow-sm">
                  <option>Mới nhất</option>
                  <option>Giá: Thấp đến Cao</option>
                  <option>Giá: Cao đến Thấp</option>
                  <option>Đánh giá cao nhất</option>
                </select>
              </div>
            </header>

            {/* Product Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              
              {/* Product Card 1 */}
              <article className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-gray-200/80 transition-all duration-300 flex flex-col justify-between">
                <div className="aspect-[3/4] overflow-hidden relative bg-gray-100">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103" src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=500" alt="Premium Wool Blazer" />
                  <span className="absolute top-3 left-3 bg-indigo-600 text-white px-2 py-0.5 text-[9px] font-bold rounded-full uppercase tracking-wider shadow-sm">New</span>
                  <button className="absolute bottom-3 right-3 w-9 h-9 bg-indigo-600 text-white rounded-full flex items-center justify-center sm:translate-y-14 sm:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-md active:scale-90 cursor-pointer">
                    <span className="material-symbols-outlined text-sm">add_shopping_cart</span>
                  </button>
                </div>
                <div className="p-4 flex flex-col gap-1">
                  <h2 className="text-sm font-medium text-gray-800 line-clamp-1 group-hover:text-indigo-600 transition-colors">Premium Wool Blazer</h2>
                  <div className="flex items-center gap-1">
                    <div className="flex text-amber-400">
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                      <span className="material-symbols-outlined text-sm">star_half</span>
                    </div>
                    <span className="text-[10px] text-gray-400 font-medium">(42)</span>
                  </div>
                  <p className="text-sm font-bold text-gray-900 mt-1">$249.00</p>
                </div>
              </article>

              {/* Product Card 2 */}
              <article className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-gray-200/80 transition-all duration-300 flex flex-col justify-between">
                <div className="aspect-[3/4] overflow-hidden relative bg-gray-100">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103" src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=500" alt="White Cotton Shirt" />
                  <button className="absolute bottom-3 right-3 w-9 h-9 bg-indigo-600 text-white rounded-full flex items-center justify-center sm:translate-y-14 sm:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-md active:scale-90 cursor-pointer">
                    <span className="material-symbols-outlined text-sm">add_shopping_cart</span>
                  </button>
                </div>
                <div className="p-4 flex flex-col gap-1">
                  <h2 className="text-sm font-medium text-gray-800 line-clamp-1 group-hover:text-indigo-600 transition-colors">Essential White Shirt</h2>
                  <div className="flex items-center gap-1">
                    <div className="flex text-amber-400">
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                    </div>
                    <span className="text-[10px] text-gray-400 font-medium">(128)</span>
                  </div>
                  <p className="text-sm font-bold text-gray-900 mt-1">$59.00</p>
                </div>
              </article>

              {/* Product Card 3 */}
              <article className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-gray-200/80 transition-all duration-300 flex flex-col justify-between">
                <div className="aspect-[3/4] overflow-hidden relative bg-gray-100">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103" src="https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?q=80&w=500" alt="Apex Smartwatch" />
                  <span className="absolute top-3 left-3 bg-red-500 text-white px-2 py-0.5 text-[9px] font-bold rounded-full uppercase tracking-wider shadow-sm">-20%</span>
                  <button className="absolute bottom-3 right-3 w-9 h-9 bg-indigo-600 text-white rounded-full flex items-center justify-center sm:translate-y-14 sm:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-md active:scale-90 cursor-pointer">
                    <span className="material-symbols-outlined text-sm">add_shopping_cart</span>
                  </button>
                </div>
                <div className="p-4 flex flex-col gap-1">
                  <h2 className="text-sm font-medium text-gray-800 line-clamp-1 group-hover:text-indigo-600 transition-colors">Apex Smartwatch Gen 5</h2>
                  <div className="flex items-center gap-1">
                    <div className="flex text-amber-400">
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                      <span className="material-symbols-outlined text-sm">star_outline</span>
                    </div>
                    <span className="text-[10px] text-gray-400 font-medium">(85)</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-sm font-bold text-gray-900">$199.00</p>
                    <p className="text-xs text-gray-400 line-through">$249.00</p>
                  </div>
                </div>
              </article>

              {/* Product Card 4 */}
              <article className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-gray-200/80 transition-all duration-300 flex flex-col justify-between">
                <div className="aspect-[3/4] overflow-hidden relative bg-gray-100">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103" src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=500" alt="Sonic Pro Headphones" />
                  <button className="absolute bottom-3 right-3 w-9 h-9 bg-indigo-600 text-white rounded-full flex items-center justify-center sm:translate-y-14 sm:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-md active:scale-90 cursor-pointer">
                    <span className="material-symbols-outlined text-sm">add_shopping_cart</span>
                  </button>
                </div>
                <div className="p-4 flex flex-col gap-1">
                  <h2 className="text-sm font-medium text-gray-800 line-clamp-1 group-hover:text-indigo-600 transition-colors">Sonic Pro Headphones</h2>
                  <div className="flex items-center gap-1">
                    <div className="flex text-amber-400">
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                    </div>
                    <span className="text-[10px] text-gray-400 font-medium">(210)</span>
                  </div>
                  <p className="text-sm font-bold text-gray-900 mt-1">$329.00</p>
                </div>
              </article>

              {/* Product Card 5 */}
              <article className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-gray-200/80 transition-all duration-300 flex flex-col justify-between">
                <div className="aspect-[3/4] overflow-hidden relative bg-gray-100">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103" src="https://images.unsplash.com/photo-1460353581641-37baddab0fa2?q=80&w=500" alt="Velocity Runner X" />
                  <button className="absolute bottom-3 right-3 w-9 h-9 bg-indigo-600 text-white rounded-full flex items-center justify-center sm:translate-y-14 sm:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-md active:scale-90 cursor-pointer">
                    <span className="material-symbols-outlined text-sm">add_shopping_cart</span>
                  </button>
                </div>
                <div className="p-4 flex flex-col gap-1">
                  <h2 className="text-sm font-medium text-gray-800 line-clamp-1 group-hover:text-indigo-600 transition-colors">Velocity Runner X</h2>
                  <div className="flex items-center gap-1">
                    <div className="flex text-amber-400">
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                      <span className="material-symbols-outlined text-sm">star_outline</span>
                    </div>
                    <span className="text-[10px] text-gray-400 font-medium">(15)</span>
                  </div>
                  <p className="text-sm font-bold text-gray-900 mt-1">$115.00</p>
                </div>
              </article>

              {/* Product Card 6 */}
              <article className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-gray-200/80 transition-all duration-300 flex flex-col justify-between">
                <div className="aspect-[3/4] overflow-hidden relative bg-gray-100">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103" src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=500" alt="Classic Heritage Shades" />
                  <button className="absolute bottom-3 right-3 w-9 h-9 bg-indigo-600 text-white rounded-full flex items-center justify-center sm:translate-y-14 sm:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-md active:scale-90 cursor-pointer">
                    <span className="material-symbols-outlined text-sm">add_shopping_cart</span>
                  </button>
                </div>
                <div className="p-4 flex flex-col gap-1">
                  <h2 className="text-sm font-medium text-gray-800 line-clamp-1 group-hover:text-indigo-600 transition-colors">Classic Heritage Shades</h2>
                  <div className="flex items-center gap-1">
                    <div className="flex text-amber-400">
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                      <span className="material-symbols-outlined text-sm fill-icon">star</span>
                    </div>
                    <span className="text-[10px] text-gray-400 font-medium">(56)</span>
                  </div>
                  <p className="text-sm font-bold text-gray-900 mt-1">$145.00</p>
                </div>
              </article>

            </div>

            {/* Pagination (Phân trang nhỏ gọn thanh lịch) */}
            <nav className="mt-12 flex justify-center items-center gap-1.5">
              <button className="w-8 h-8 flex items-center justify-center rounded-xl border border-gray-200 hover:border-indigo-600 bg-white text-gray-600 transition-all cursor-pointer">
                <span className="material-symbols-outlined text-sm">chevron_left</span>
              </button>
              <button className="w-8 h-8 flex items-center justify-center rounded-xl bg-indigo-600 text-white text-xs font-bold shadow-sm cursor-pointer">1</button>
              <button className="w-8 h-8 flex items-center justify-center rounded-xl border border-gray-200 hover:border-indigo-600 bg-white text-xs text-gray-600 transition-all cursor-pointer">2</button>
              <button className="w-8 h-8 flex items-center justify-center rounded-xl border border-gray-200 hover:border-indigo-600 bg-white text-xs text-gray-600 transition-all cursor-pointer">3</button>
              <span className="px-1 text-xs text-gray-400">...</span>
              <button className="w-8 h-8 flex items-center justify-center rounded-xl border border-gray-200 hover:border-indigo-600 bg-white text-xs text-gray-600 transition-all cursor-pointer">12</button>
              <button className="w-8 h-8 flex items-center justify-center rounded-xl border border-gray-200 hover:border-indigo-600 bg-white text-gray-600 transition-all cursor-pointer">
                <span className="material-symbols-outlined text-sm">chevron_right</span>
              </button>
            </nav>

          </div>
        </div>
      </main>
    </div>
  )
}

export default Productlist