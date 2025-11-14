



function signup(userName) {
    let users = ["ram", "sham", "rita"]; 
    if (users.includes(userName)) {
        return "User Already Registered, Please Login";
    } else {
        users.push(userName);
        return "Signup Successful, Please Login";
    }
}
console.log(signup("ram"));
console.log(signup("john"));


// index.js (feature/Login branch)
function signup(userName) {
    let users = ["ram", "sham", "rita"];
    if (users.includes(userName)) {
        return "User Already Registered, Please Login";
    } else {
        users.push(userName);
        return "Signup Successful, Please Login";
    }
}

function login(userName, password) {
    let users = ["ram", "sham", "rita"]; 
    let correctPassword = "Emp@123";
    if (!users.includes(userName)) {
        return "User Not Found, Please Signup";
    }
    if (password !== correctPassword) {
        return "Wrong Password....";
    }
    return "Login Successful...";
}
console.log(login("ram", "wrong"));    
console.log(login("john", "Emp@123"));
