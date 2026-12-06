# Kế hoạch dự án cuối khoá ReactJS — AirBnB Clone

**Team:** Khoa & Trung
**Backend có sẵn (Cybersoft cấp):** `https://airbnbnew.cybersoft.edu.vn` — Swagger: `https://airbnbnew.cybersoft.edu.vn/swagger/index.html`
**Wireframe:** `AirBnB-wireframe.bmpr` (Balsamiq) — đã bóc tách toàn bộ màn hình bên dưới.
**Tham khảo coding convention:** `D:\_cybersoft\_cybersoft\reactjsbc97` (code giáo viên)

---

## 1. Mục tiêu & phạm vi

Build lại giao diện AirBnB (client + trang quản trị) tiêu thụ API có sẵn, đạt đủ các tiêu chí chấm điểm (xem mục 8). Không cần build/deploy backend — chỉ gọi API Cybersoft.

## 2. Tech stack (theo chuẩn giáo viên + mở rộng)

| Nhóm | Lựa chọn | Ghi chú |
|---|---|---|
| Build tool | Vite + React 19 | đã scaffold sẵn trong repo |
| Routing | `react-router-dom` v7 + `history` (để dùng `history.push` trong axios interceptor ngoài component) | giống `useRouting` custom hook của giáo viên |
| State | `@reduxjs/toolkit` + `react-redux` | 1 slice/reducer cho mỗi domain: `auth`, `viTri`, `phong`, `datPhong`, `nguoiDung` |
| Form | `formik` + `yup` | validate đăng ký/đăng nhập/CRUD admin |
| HTTP | `axios` instance riêng (`src/middlewares/http.js`) | interceptor tự gắn header `tokenCybersoft` + `token` (sau khi login), xử lý lỗi 401/403 |
| CSS | **Bootstrap 5** (`bootstrap` + `react-bootstrap`) | grid `container/row/col-*` có sẵn breakpoint `sm/md/lg/xl`, đáp ứng yêu cầu responsive iPhone/iPad nhanh, component Modal/Dropdown/Navbar dùng luôn cho admin |
| UI phụ trợ | `react-toastify` (thông báo), `swiper` (carousel ảnh phòng), `react-datepicker` (chọn ngày đặt phòng), `sweetalert2` (confirm xoá) | đây là phần "vận dụng kiến thức mở rộng" theo yêu cầu đề bài |
| Env | `.env` (Vite) | `VITE_BASE_URL`, `VITE_TOKEN_CYBERSOFT` — xem mục 5b |
| Lint/format | eslint (có sẵn) + prettier | thêm prettier để đồng bộ style giữa 2 người |

> Lý do chọn Bootstrap thay Tailwind: ít phải nhớ nhiều class utility hơn, có sẵn component (Modal, Navbar, Dropdown, Pagination) dùng nhanh cho phần admin, phù hợp nếu 2 người chưa quen Tailwind. `react-bootstrap` cho component dạng React thay vì thao tác DOM bằng tay.

## 3. Cấu trúc thư mục (theo mẫu giáo viên)

```
src/
  assets/            # ảnh, icon tĩnh
  components/        # Header, Footer, Sidebar, Pagination, SearchBox, RoomCard, Loading, ProtectedRoute
  constants/         # appConstants.js (BASE_URL, TOKEN_CYBERSOFT)
  customhooks/       # useRouting.js, useAuth.js
  middlewares/       # http.js (axios instance + interceptor)
  pages/
    HomePage/
    RoomList/
    RoomDetail/
    Login/
    Register/
    Profile/
    admin/
      Dashboard/
      UserManagement/
      LocationManagement/
      RoomManagement/
      BookingManagement/
  redux/
    reducers/        # authReducer, viTriReducer, phongReducer, datPhongReducer, nguoiDungReducer
    store.js
  routes/
    routes.jsx        # khai báo route tập trung
    ProtectedRoute.jsx
  templates/
    HomeTemplate.jsx   # layout client (Header/Footer)
    AdminTemplate.jsx  # layout admin (Sidebar)
  main.jsx
```

## 4. Màn hình & route (từ wireframe Balsamiq)

| # | Màn hình (wireframe) | Route đề xuất | Ghi chú UI |
|---|---|---|---|
| 1 | Trang Chủ | `/` | danh sách vị trí (card ảnh), search box, click vào vị trí → sang #2 |
| 2 | Danh sách phòng | `/phong-thue/vi-tri/:maViTri` | lọc phòng theo `maViTri`, click phòng → #3 |
| 3 | Chi tiết phòng | `/phong-thue/:id` | ảnh, mô tả, tiện ích, lịch đặt phòng, form đặt phòng, danh sách + thêm bình luận |
| 4 | Đăng ký | `/dang-ky` | form Formik+Yup, gọi `POST /api/auth/signup` |
| 5 | Đăng nhập | `/dang-nhap` | gọi `POST /api/auth/signin`, lưu token + redirect theo role |
| 6 | Thông tin cá nhân | `/thong-tin-ca-nhan` | sửa thông tin, đổi avatar, xem phòng đã đặt |
| 7 | Quản lý người dùng (admin) | `/admin/nguoi-dung` | DataGrid + search + CRUD + phân quyền |
| 8 | Quản lý vị trí/phòng/đặt phòng (admin) | `/admin/vi-tri`, `/admin/phong`, `/admin/dat-phong` | 3 trang CRUD riêng, dùng chung `AdminTemplate` |

**Responsive:** dùng grid Bootstrap `row` + `col-12 col-sm-6 col-md-4 col-lg-3` cho card (vị trí, phòng) → mobile 1 cột, tablet/iPad (`sm`/`md`, ≥576px/≥768px) 2 cột, desktop (`lg`, ≥992px) 3–4 cột.

## 5. API mapping (đã lấy trực tiếp từ Swagger thật, không dùng tên cũ trong wireframe)

> ⚠️ Lưu ý: wireframe ghi `/api/binh-luan/lay-binh-luan-theo-cong-viec/{MaCongViec}` và `/api/users/{id}` — đây là naming cũ. **Dùng theo Swagger hiện tại** (chuẩn, đã verify):

Header bắt buộc mọi request: `tokenCybersoft`. Request cần đăng nhập thêm header `token` (access token lúc signin trả về).

**Auth**
- `POST /api/auth/signup` — body `ThongTinNguoiDung {name, email, password, phone, birthday, gender, role}`
- `POST /api/auth/signin` — body `DangNhapView {email, password}`

**ViTri**
- `GET /api/vi-tri`, `GET /api/vi-tri/{id}`
- `GET /api/vi-tri/phan-trang-tim-kiem?pageIndex&pageSize&keyword`
- `POST /api/vi-tri`, `PUT /api/vi-tri/{id}`, `DELETE /api/vi-tri/{id}` — body `ViTriViewModel {tenViTri, tinhThanh, quocGia, hinhAnh}`
- `POST /api/vi-tri/upload-hinh-vitri?maViTri=` — multipart `formFile`

**Phong**
- `GET /api/phong-thue`, `GET /api/phong-thue/{id}`
- `GET /api/phong-thue/lay-phong-theo-vi-tri?maViTri=`
- `GET /api/phong-thue/phan-trang-tim-kiem?pageIndex&pageSize&keyword`
- `POST /api/phong-thue`, `PUT /api/phong-thue/{id}`, `DELETE /api/phong-thue/{id}` — body `PhongViewModel {tenPhong, khach, phongNgu, giuong, phongTam, moTa, giaTien, mayGiat, banLa, tivi, dieuHoa, wifi, bep, doXe, hoBoi, banUi, maViTri, hinhAnh}`
- `POST /api/phong-thue/upload-hinh-phong?maPhong=` — multipart `formFile`

**DatPhong**
- `GET /api/dat-phong`, `GET /api/dat-phong/{id}`
- `GET /api/dat-phong/lay-theo-nguoi-dung/{MaNguoiDung}`
- `POST /api/dat-phong`, `PUT /api/dat-phong/{id}`, `DELETE /api/dat-phong/{id}` — body `DatPhongViewModel {maPhong, ngayDen, ngayDi, soLuongKhach, maNguoiDung}`

**BinhLuan**
- `GET /api/binh-luan`, `GET /api/binh-luan/lay-binh-luan-theo-phong/{MaPhong}`
- `POST /api/binh-luan`, `PUT /api/binh-luan/{id}`, `DELETE /api/binh-luan/{id}` — body `BinhLuanViewModel {maPhong, maNguoiBinhLuan, ngayBinhLuan, noiDung, saoBinhLuan}`

**NguoiDung**
- `GET /api/users`, `GET /api/users/{id}`, `GET /api/users/search/{TenNguoiDung}`
- `GET /api/users/phan-trang-tim-kiem?pageIndex&pageSize&keyword`
- `POST /api/users`, `DELETE /api/users?id=`, `PUT /api/users/{id}` — body `CapNhatNguoiDung {name, email, phone, birthday, gender, role}`
- `POST /api/users/upload-avatar` — multipart `formFile`

## 5b. Cấu hình `.env` (token/base url không hardcode)

Tạo file `.env` ở root (Khoa setup, đã thêm vào `.gitignore`, **không commit**):

```
VITE_BASE_URL=https://airbnbnew.cybersoft.edu.vn
VITE_TOKEN_CYBERSOFT=<token được cấp cho lớp>
```

Tạo thêm `.env.example` (commit được, không chứa giá trị thật) để Trung biết cần khai báo gì khi pull code về:

```
VITE_BASE_URL=
VITE_TOKEN_CYBERSOFT=
```

`src/constants/appConstants.js`:

```js
export const BASE_URL = import.meta.env.VITE_BASE_URL;
export const TOKEN_CYBERSOFT = import.meta.env.VITE_TOKEN_CYBERSOFT;
```

> Khi deploy lên Vercel/Netlify, khai báo lại 2 biến này trong phần Environment Variables của dashboard deploy (không lấy từ file `.env` local).

## 6. Phân chia công việc (2 người)

> Phân công theo yêu cầu: **Khoa** lo hạ tầng ban đầu (setup project, infra dùng chung) + deploy + một vài chức năng nhỏ; **phần còn lại (đa số màn hình) do Trung đảm nhiệm**.

### Giai đoạn 0 — Hạ tầng chung (Khoa làm, ~2–3 ngày đầu)
- Setup Bootstrap, eslint/prettier, folder structure, `.env` / `.env.example` (mục 5b)
- `redux/store.js`, `middlewares/http.js` (axios + interceptor theo mẫu giáo viên, đổi `/api/Users/RefeshToken` → kiểm tra xem API thật có endpoint refresh token hay không; nếu không có thì bỏ phần refresh, chỉ xử lý logout khi 401)
- `routes/routes.jsx`, `ProtectedRoute.jsx` (check đăng nhập + check role admin)
- `templates/HomeTemplate.jsx`, `templates/AdminTemplate.jsx`
- Component dùng chung: `Header`, `Footer`, `Sidebar`, `Pagination`, `Loading`, `SearchBox`
- Tạo repo GitHub, mời Trung làm collaborator, tạo board Trello/Excel (cột Backlog/Doing/Review/Done)
- Sau khi xong hạ tầng, push lên `main`, Trung pull về để bắt đầu nhận task

### Khoa — Setup/infra + Deploy + một vài chức năng
1. Toàn bộ Giai đoạn 0 ở trên
2. Trang Chủ (`/`) — danh sách vị trí, search, phân trang (chức năng đơn giản, tận dụng ngay các component vừa setup để làm mẫu quy ước code cho Trung theo)
3. Đăng ký (`/dang-ky`) + Đăng nhập (`/dang-nhap`) — vì gắn liền với `authReducer`/interceptor/`ProtectedRoute` vừa dựng ở GĐ0, Khoa làm luôn cho liền mạch
4. Deploy FE lên Vercel/Netlify (kể cả các lần deploy lại sau khi Trung merge tính năng mới), cấu hình env trên dashboard deploy
5. Review/merge Pull Request của Trung trong suốt dự án

### Trung — Toàn bộ phần còn lại (khối lượng chính)
1. Danh sách phòng theo vị trí (`/phong-thue/vi-tri/:maViTri`)
2. Chi tiết phòng (`/phong-thue/:id`) — carousel ảnh, form đặt phòng (check trùng lịch ở FE), danh sách + thêm bình luận (rating sao)
3. Thông tin cá nhân (`/thong-tin-ca-nhan`) — sửa thông tin, đổi avatar, danh sách phòng đã đặt (gọi `lay-theo-nguoi-dung`)
4. Admin Dashboard (`/admin`) — khung trang tổng quan
5. Admin — Quản lý vị trí (`/admin/vi-tri`): DataGrid, search, CRUD, upload ảnh
6. Admin — Quản lý phòng (`/admin/phong`): DataGrid, search, CRUD, upload ảnh, chọn vị trí (dropdown từ API ViTri)
7. Admin — Quản lý người dùng (`/admin/nguoi-dung`): DataGrid, search theo tên/tài khoản, CRUD, thêm quản trị viên (set `role=ADMIN`)
8. Admin — Quản lý đặt phòng (`/admin/dat-phong`): DataGrid, search, sửa/xoá booking

> Ghi chú: Trung code trên nền hạ tầng Khoa đã dựng (template/component/redux/axios có sẵn), mỗi màn hình 1 nhánh `feature/...` + Pull Request để Khoa review trước khi merge.

### Việc làm chung ở cuối (cả 2)
- Review chéo toàn bộ clean-code checklist (mục 8)
- Test responsive trên Chrome DevTools (iPhone SE/12/14, iPad)
- Quay video demo Youtube (chia đôi phần quay: Khoa quay luồng khách, Trung quay luồng admin + login/logout)

## 7. Quy trình Git

- Repo GitHub chung, nhánh `main` bảo vệ (không push thẳng).
- Nhánh làm việc: `feature/<ten-man-hinh>` ví dụ `feature/trang-chu`, `feature/dang-nhap`.
- Mỗi tính năng xong → tạo Pull Request → người còn lại review (ít nhất đọc qua, góp ý) → merge vào `main`.
- Commit message ngắn gọn, rõ ràng: `feat: thêm form đặt phòng`, `fix: sửa lỗi validate yup đăng ký`.
- `.gitignore` đã có sẵn (loại `node_modules`, `dist`, `.env`).

## 8. Checklist chấm điểm (map theo slide đề bài) — dùng để tự review trước khi nộp

- [ ] Wireframe đầy đủ màn hình theo nghiệp vụ (đã có file `.bmpr`)
- [ ] UI đúng chuẩn: phối màu, font, bố cục, animation (hover/transition CSS/Bootstrap), validation (Yup), search (vị trí/phòng/người dùng)
- [ ] Responsive iPhone + iPad cho mọi trang
- [ ] Đầy đủ chức năng theo API thật (mục 5)
- [ ] Clean code: camelCase biến/hàm, PascalCase component/class, hàm nhỏ-1 việc, không comment thừa, không biến/code chết, không lặp code
- [ ] Quản lý code bằng GitHub, có chia nhánh/PR
- [ ] Quản lý task bằng Trello (hoặc Excel) — có bằng chứng (screenshot) để nộp kèm
- [ ] Deploy FE (Vercel/Netlify)
- [ ] Vận dụng kiến thức mở rộng: Bootstrap/react-bootstrap, Formik+Yup, Swiper, react-datepicker, toastify, biến môi trường `.env` (ghi rõ trong README các kỹ thuật mở rộng đã dùng)
- [ ] Link GitHub + link online + link Youtube demo (nộp theo Phần 2 đề bài)

## 9. Mốc thời gian đề xuất (điều chỉnh theo deadline thật của lớp)

| Tuần | Nội dung |
|---|---|
| Tuần 1 | Khoa: Giai đoạn 0 (hạ tầng) + Trang chủ + Đăng ký/Đăng nhập + deploy bản đầu · Trung: bắt đầu Danh sách phòng + Chi tiết phòng (sau khi Khoa xong GĐ0, khoảng giữa tuần) |
| Tuần 2 | Trung: hoàn thiện Chi tiết phòng (đặt phòng, bình luận) + Thông tin cá nhân · Khoa: review PR, deploy lại, hỗ trợ khi cần |
| Tuần 3 | Trung: Admin Dashboard + Quản lý vị trí + Quản lý phòng · Khoa: review PR, deploy lại |
| Tuần 4 | Trung: Admin Quản lý người dùng + Quản lý đặt phòng · Khoa: deploy bản cuối, review chéo clean code, responsive polish, quay video, viết README, nộp bài (cả 2 cùng làm) |

## 10. Việc cần làm ngay (next steps)

1. Cả 2 cùng ngồi review file wireframe `AirBnB-wireframe.bmpr` 1 lượt (mở bằng Balsamiq) để thống nhất UI chi tiết.
2. **Khoa**: khởi tạo repo GitHub, push code hiện tại (`reactjs_cuoikhoa/`), thêm Trung làm collaborator.
3. **Khoa**: cài dependencies: `npm i react-router-dom history @reduxjs/toolkit react-redux axios formik yup bootstrap react-bootstrap react-toastify swiper react-datepicker sweetalert2 -D prettier`
4. **Khoa**: tạo `.env` + `.env.example` theo mục 5b, xin token lớp (`VITE_TOKEN_CYBERSOFT`) điền vào `.env` (không commit).
5. **Khoa**: hoàn thành Giai đoạn 0 + Trang chủ + Đăng ký/Đăng nhập, deploy bản đầu tiên, push lên `main`.
6. **Trung**: pull code, tạo file `.env` của mình từ `.env.example`, bắt đầu nhận task từ mục 6 theo nhánh `feature/...`.
