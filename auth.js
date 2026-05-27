// ========== LXFERTANONYMOUSXOM - OWNER FORCE SYSTEM ==========
window.currentUser = {
    username: "LXFERTANONYMOUSXOM",
    role: "Owner",
    isLoggedIn: true
};

window.usersDB = [
    { username: "LXFERTANONYMOUSXOM", password: "xso", role: "Owner" },
    { username: "XSOController", password: "xso3040", role: "Owner" }
];

function register(username, password) {
    if(usersDB.find(u=>u.username===username)) return false;
    usersDB.push({ username, password, role: "Free" });
    return true;
}

function login(username, password) {
    let user = usersDB.find(u=>u.username===username && u.password===password);
    if(user) {
        currentUser = { username: user.username, role: user.role, isLoggedIn: true };
        if(window.updateDashboardUI) window.updateDashboardUI();
        return true;
    }
    return false;
}

if(currentUser.username === "LXFERTANONYMOUSXOM" || currentUser.username === "XSOController") {
    currentUser.role = "Owner";
}

if(typeof updateDashboardUI === 'function') {
    updateDashboardUI();
}