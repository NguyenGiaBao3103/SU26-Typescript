import React from "react";
import { Link } from "react-router-dom";

const Register = () => {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col justify-between antialiased text-gray-800">
      <style
        dangerouslySetInnerHTML={{
          __html:
            "\n body {\n background-color: #f9fafb;\n font-family: 'Inter', sans-serif;\n }\n .material-symbols-outlined {\n font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 20;\n }\n ",
        }}
      />

      {/* Main Container */}
      <main className="flex-grow flex items-center justify-center py-10 px-4">
        <div className="w-full max-w-md">
          {/* Brand Identity / Header */}
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Tham gia với chúng tôi</h1>
            <p className="text-xs text-gray-500 mt-1.5">Bắt đầu trải nghiệm mua sắm đẳng cấp tại V-Shop</p>
          </div>

          {/* Registration Form Card */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <form action="#" className="space-y-4" method="POST">
              {/* Name Field */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 block uppercase tracking-wider" htmlFor="full_name">
                  Họ và tên
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg">person</span>
                  <input
                    className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-gray-50/50"
                    id="full_name"
                    name="full_name"
                    required
                    type="text"
                  />
                </div>
              </div>

              {/* Email Field */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 block uppercase tracking-wider" htmlFor="email">
                  Email
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg">mail</span>
                  <input
                    className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-gray-50/50"
                    id="email"
                    name="email"
                    required
                    type="email"
                  />
                </div>
              </div>

              {/* Phone Field */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 block uppercase tracking-wider" htmlFor="phone">
                  Số điện thoại
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg">call</span>
                  <input
                    className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-gray-50/50"
                    id="phone"
                    name="phone"
                    required
                    type="tel"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 block uppercase tracking-wider" htmlFor="password">
                  Mật khẩu
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg">lock</span>
                  <input
                    className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-gray-50/50"
                    id="password"
                    name="password"
                    required
                    type="password"
                  />
                </div>
              </div>

              {/* Confirm Password Field */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 block uppercase tracking-wider" htmlFor="confirm_password">
                  Xác nhận mật khẩu
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg">shield</span>
                  <input
                    className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-gray-50/50"
                    id="confirm_password"
                    name="confirm_password"
                    required
                    type="password"
                  />
                </div>
              </div>

              {/* Terms & Conditions */}
              <div className="flex items-start pt-1">
                <div className="flex items-center h-4">
                  <input className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500/20 cursor-pointer" id="terms" name="terms" required type="checkbox" />
                </div>
                <div className="ml-2">
                  <label className="text-xs text-gray-500 leading-tight block" htmlFor="terms">
                    Tôi đồng ý với các{" "}
                    <a className="text-indigo-600 font-semibold hover:underline" href="#">
                      Điều khoản dịch vụ
                    </a>{" "}
                    và{" "}
                    <a className="text-indigo-600 font-semibold hover:underline" href="#">
                      Chính sách bảo mật
                    </a>
                    .
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  className="w-full bg-indigo-600 text-white py-2.5 px-4 rounded-xl text-sm font-semibold shadow-sm hover:bg-indigo-700 active:scale-[0.99] transition-all cursor-pointer"
                  type="submit"
                >
                  Tạo tài kiếm ngay
                </button>
              </div>
            </form>

            {/* Navigation to Login */}
            <div className="mt-5 text-center border-t border-gray-100 pt-4">
              <p className="text-xs text-gray-500">
                Đã có tài khoản?
                <Link to="/login">
                  <a className="text-indigo-600 font-semibold hover:underline ml-1" href="#">
                    Đăng nhập ngay
                  </a>
                </Link>
              </p>
            </div>
          </div>

          {/* Micro-interactions Indicators (Dọn gọn lại nhìn cho tinh tế) */}
          <div className="mt-5 grid grid-cols-3 gap-2 opacity-30 px-4">
            <div className="h-0.5 bg-indigo-600 rounded-full" />
            <div className="h-0.5 bg-gray-200 rounded-full" />
            <div className="h-0.5 bg-gray-200 rounded-full" />
          </div>
        </div>
      </main>

      {/* Footer nhỏ gọn */}
      <footer className="py-4 text-center text-[11px] text-gray-400 border-t border-gray-100/50">© 2024 LUXE RETAIL. Bảo lưu mọi quyền.</footer>
    </div>
  );
};

export default Register;
