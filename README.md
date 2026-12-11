### Khoa
1.
- Setup Bootstrap, eslint/prettier, folder structure
- `redux/store.js`, `middlewares/http.js`
- `routes/routes.jsx`, `ProtectedRoute.jsx`
- `templates/HomeTemplate.jsx`, `templates/AdminTemplate.jsx`
- Component dùng chung: `Header`, `Footer`, `Sidebar`, `Pagination`, `Loading`, `SearchBox`
2. Trang Chủ (`/`) — danh sách vị trí, search, phân trang
3. Đăng ký (`/dang-ky`) + Đăng nhập (`/dang-nhap`)
4. Deploy Vercel.

### Trung
1. Danh sách phòng theo vị trí (`/phong-thue/vi-tri/:maViTri`)
2. Chi tiết phòng (`/phong-thue/:id`) — carousel ảnh, form đặt phòng (check trùng lịch ở FE), danh sách + thêm bình luận (rating sao)
3. Thông tin cá nhân (`/thong-tin-ca-nhan`) — sửa thông tin, đổi avatar, danh sách phòng đã đặt (gọi `lay-theo-nguoi-dung`)
4. Admin Dashboard (`/admin`) — khung trang tổng quan
5. Admin — Quản lý vị trí (`/admin/vi-tri`): DataGrid, search, CRUD, upload ảnh
6. Admin — Quản lý phòng (`/admin/phong`): DataGrid, search, CRUD, upload ảnh, chọn vị trí (dropdown từ API ViTri)
7. Admin — Quản lý người dùng (`/admin/nguoi-dung`): DataGrid, search theo tên/tài khoản, CRUD, thêm quản trị viên (set `role=ADMIN`)
8. Admin — Quản lý đặt phòng (`/admin/dat-phong`): DataGrid, search, sửa/xoá booking

### Việc làm chung ở cuối (cả 2)
- Review chéo toàn bộ code
- Test responsive trên Chrome DevTools
- Quay video demo Youtube
