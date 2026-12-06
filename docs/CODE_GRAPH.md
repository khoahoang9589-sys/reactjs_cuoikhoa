# CODE GRAPH — Airbnb Clone (reactjs_cuoikhoa)
> Internal — NOT deployed. For AI agent & devs only.
> Last updated: 2026-12-06

## Shared (components/)
- `style.css` + `styles/` — CSS tokens (`_tokens.css`, Light/Dark via `data-theme` + `data-bs-theme`), layout, header, sidebar, home, auth
- `Header.jsx` — client sticky navbar, SearchBox, theme toggle, user dropdown menu
- `Footer.jsx` — client 3-column responsive footer
- `Sidebar.jsx` — admin collapsible/mobile-drawer navigation + ThemeSelector
- `SearchBox.jsx` — pill search form with clear & submit
- `Pagination.jsx` — Bootstrap pagination with ellipsis
- `RoomCard.jsx` — reusable room card for RoomList
- `Loading.jsx` — global overlay (`LoadingContext`) + inline spinner
- `ErrorBoundary.jsx` — React error boundary fallback
- `ThemeSelector.jsx` — Light/Dark theme switcher

## Contexts & Hooks (context/, customhooks/)
- `ThemeContext.jsx` / `useTheme.js` — light/dark state synced to `data-theme` & `data-bs-theme`
- `LoadingContext.jsx` / `useLoading.js` — tracks global `api-request-start` / `api-request-end`
- `useAuth.js` — wraps `authReducer` (`user`, `token`, `isAuthenticated`, `isAdmin`, `signin`, `signup`, `logout`)
- `useRouting.js`, `useRedux.js`, `useIsMobile.js`

## Infra & State (constants/, middlewares/, redux/, routes/, templates/)
- `constants/appConstants.js` — `BASE_URL`, `TOKEN_CYBERSOFT`, `STORAGE_KEYS`, `USER_ROLES`, `DEFAULT_PAGE_SIZE`
- `middlewares/http.js` — axios instance attaching `tokenCybersoft` + `token` headers, handles 401/403 via `history`
- `redux/store.js` — combines `authReducer`, `viTriReducer`, `phongReducer`, `datPhongReducer`, `nguoiDungReducer`
- `routes/routes.jsx` & `ProtectedRoute.jsx` — lazy-loaded client & admin routes + role guard + `/403` + `*` 404
- `templates/HomeTemplate.jsx`, `templates/AdminTemplate.jsx`

## Pages (pages/)

### HomePage (Khoa — Done)
- Path: `src/pages/HomePage/HomePage.jsx` (route `/`)
- State/API: `viTriReducer` → `GET /api/vi-tri/phan-trang-tim-kiem`
- Features: hero search synchronized with URL `?keyword=&page=`, 4-state UI (skeleton/error/empty/grid), pagination, navigates to `/phong-thue/vi-tri/:maViTri`

### Auth — Login & Register (Khoa — Done)
- Path: `src/pages/Login/Login.jsx` (`/dang-nhap`), `src/pages/Register/Register.jsx` (`/dang-ky`)
- State/API: `authReducer` → `POST /api/auth/signin`, `POST /api/auth/signup`
- Features: Formik + Yup validation, role-based redirect (`ADMIN` → `/admin`, `USER` → `/` or `state.from`)

### Placeholder Pages (Trung — To Implement)
- `RoomList/RoomList.jsx` (`/phong-thue/vi-tri/:maViTri`)
- `RoomDetail/RoomDetail.jsx` (`/phong-thue/:id`)
- `Profile/Profile.jsx` (`/thong-tin-ca-nhan`, protected)
- `admin/Dashboard/Dashboard.jsx` (`/admin`, ADMIN only)
- `admin/UserManagement/UserManagement.jsx` (`/admin/nguoi-dung`, ADMIN only)
- `admin/LocationManagement/LocationManagement.jsx` (`/admin/vi-tri`, ADMIN only)
- `admin/RoomManagement/RoomManagement.jsx` (`/admin/phong`, ADMIN only)
- `admin/BookingManagement/BookingManagement.jsx` (`/admin/dat-phong`, ADMIN only)
