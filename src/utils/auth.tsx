export const saveUser = (user: any) => {
    localStorage.setItem("userData", JSON.stringify(user));
    localStorage.setItem("isLogin", "true");
};

export const removeUser = () => {
    localStorage.removeItem("userData");
    localStorage.setItem("isLogin", "false");
};

export const getUser = () => {
    try {
        return JSON.parse(localStorage.getItem("userData") || "null");
    } catch {
        return null;
    }
};

export const isAuthenticated = () => localStorage.getItem("isLogin") === "true";
