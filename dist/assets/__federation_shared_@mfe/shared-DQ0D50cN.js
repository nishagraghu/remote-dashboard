import { importShared } from '../__federation_fn_import-BOFgjTBz.js';

const {createSlice: createSlice$2} = await importShared('@reduxjs/toolkit');

const menuItems = [
    {
        id: "dashboard",
        label: "Dashboard",
        icon: "LayoutDashboard",
        remote: "dashboard",
    },
    {
        id: "components",
        label: "Components",
        icon: "Palette",
        submenu: [
            { id: "components-showcase", label: "All Components", remote: "dashboard" },
            { id: "forms-showcase", label: "Forms & Inputs", remote: "dashboard" },
            { id: "data-grid", label: "Data Grid", remote: "dashboard" },
        ],
    },
    {
        id: "admin",
        label: "Admin",
        icon: "Shield",
        remote: "dashboard",
    },
    {
        id: "auth",
        label: "Authentication",
        icon: "LogIn",
        submenu: [
            { id: "auth-login", label: "Login", remote: "auth" },
            { id: "auth-register", label: "Register", remote: "auth" },
            { id: "auth-forgot-password", label: "Forgot Password", remote: "auth" },
            { id: "auth-otp-verify", label: "OTP Verify", remote: "auth" },
        ],
    },
    {
        id: "profile",
        label: "Profile",
        icon: "UserCircle",
        remote: "dashboard",
    },
];
const initialState$2 = {
    activeMenu: "dashboard",
    activeSubmenu: null,
    collapsed: false,
    menuItems,
};
const sidebarSlice = createSlice$2({
    name: "sidebar",
    initialState: initialState$2,
    reducers: {
        setActiveMenu(state, action) {
            state.activeMenu = action.payload;
            state.activeSubmenu = null;
        },
        setActiveSubmenu(state, action) {
            state.activeSubmenu = action.payload;
        },
        toggleCollapsed(state) {
            state.collapsed = !state.collapsed;
        },
    },
});
const { setActiveMenu, setActiveSubmenu, toggleCollapsed } = sidebarSlice.actions;
const sidebarReducer = sidebarSlice.reducer;

const {createSlice: createSlice$1} = await importShared('@reduxjs/toolkit');

const initialState$1 = {
    isAuthenticated: false,
    user: null,
    token: null,
};
const authSlice = createSlice$1({
    name: "auth",
    initialState: initialState$1,
    reducers: {
        login(state, action) {
            state.isAuthenticated = true;
            state.user = action.payload.user;
            state.token = action.payload.token;
        },
        logout(state) {
            state.isAuthenticated = false;
            state.user = null;
            state.token = null;
        },
    },
});
const { login, logout } = authSlice.actions;
const authReducer = authSlice.reducer;

const {createSlice} = await importShared('@reduxjs/toolkit');

const initialState = {
    theme: "light",
    glassSettings: {
        opacity: 0.05,
        blur: 16,
        saturation: 180,
        borderOpacity: 0.1,
        shadowOpacity: 0.05,
        radius: 0.5,
    },
};
const globalSlice = createSlice({
    name: "global",
    initialState,
    reducers: {
        setTheme(state, action) {
            state.theme = action.payload;
        },
        setGlassSettings(state, action) {
            state.glassSettings = { ...state.glassSettings, ...action.payload };
        },
    },
});
const { setTheme, setGlassSettings } = globalSlice.actions;
const globalReducer = globalSlice.reducer;

const {configureStore,combineReducers} = await importShared('@reduxjs/toolkit');
const rootReducer = combineReducers({
    sidebar: sidebarReducer,
    auth: authReducer,
    global: globalReducer,
});
function createStore(preloadedState) {
    return configureStore({
        reducer: rootReducer,
        preloadedState,
    });
}

const {useDispatch,useSelector,useStore} = await importShared('react-redux');

const useAppDispatch = useDispatch;
const useAppSelector = useSelector;
const useAppStore = useStore;

export { authReducer, createStore, globalReducer, login, logout, setActiveMenu, setActiveSubmenu, setGlassSettings, setTheme, sidebarReducer, toggleCollapsed, useAppDispatch, useAppSelector, useAppStore };
