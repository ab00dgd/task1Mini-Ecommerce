
// =====================================
// Authentication Module
// =====================================

// Get registered users
function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

// Save users
function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

// Register New User
export function registerUser(name, email, password) {

    name = name.trim();
    email = email.trim().toLowerCase();

    if (!name || !email || !password) {
        return {
            success: false,
            message: "Please fill in all fields."
        };
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return {
            success: false,
            message: "Please enter a valid email."
        };
    }

    if (password.length < 6) {
        return {
            success: false,
            message: "Password must be at least 6 characters."
        };
    }

    const users = getUsers();

    const existingUser = users.find(function(user) {
        return user.email === email;
    });

    if (existingUser) {
        return {
            success: false,
            message: "This email is already registered."
        };
    }

    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password
    };

    users.push(newUser);
    saveUsers(users);

    return {
        success: true,
        message: "Account created successfully!"
    };
}

// Login User
export function loginUser(email, password) {

    email = email.trim().toLowerCase();

    const users = getUsers();

    const user = users.find(function(item) {
        return item.email === email &&
               item.password === password;
    });

    if (!user) {
        return {
            success: false,
            message: "Invalid email or password."
        };
    }

    const loggedInUser = {
        id: user.id,
        name: user.name,
        email: user.email
    };

    localStorage.setItem(
        "currentUser",
        JSON.stringify(loggedInUser)
    );

    return {
        success: true,
        message: "Login successful!",
        user: loggedInUser
    };
}

// Get Current User
export function getCurrentUser() {

    return JSON.parse(
        localStorage.getItem("currentUser")
    );
}

// Logout User
export function logoutUser() {

    localStorage.removeItem("currentUser");

    window.location.href = "index.html";
}
