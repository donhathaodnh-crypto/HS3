// ======================
// FIREBASE CONFIG
// ======================
const firebaseConfig = {
  apiKey: "AIzaSyAVlJp-vB-Z-yolXAKtZrQjzt75dTuQUKA",
  authDomain: "vattu-dienlanhhoangsang.firebaseapp.com",
  projectId: "vattu-dienlanhhoangsang",
  storageBucket: "vattu-dienlanhhoangsang.appspot.com",
  messagingSenderId: "304816877927",
  appId: "1:304816877927:web:f238cef85c64b133ad7fc2"
};

// init firebase
firebase.initializeApp(firebaseConfig);
const provider = new firebase.auth.GoogleAuthProvider();

// ======================
// LOGIN GOOGLE
// ======================
function loginGoogle() {
  firebase.auth().signInWithPopup(provider)
    .then(result => {
      const user = result.user;

      localStorage.setItem("currentUser", user.displayName);
      localStorage.setItem("avatar", user.photoURL);

      loadUser();
      closeLogin();
    })
    .catch(err => console.log(err));
}

// ======================
// LOGIN LOCAL
// ======================
function handleRegister() {
  let user = document.getElementById("loginUser").value.trim();
  let pass = document.getElementById("loginPass").value.trim();
  let msg = document.getElementById("loginMessage");

  if (!user || !pass) {
    msg.innerText = "Nhập đầy đủ thông tin!";
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.find(u => u.user === user)) {
    msg.innerText = "Tài khoản đã tồn tại!";
    return;
  }

  users.push({ user, pass });
  localStorage.setItem("users", JSON.stringify(users));

  msg.style.color = "green";
  msg.innerText = "Đăng ký thành công!";
}

function handleLogin() {
  let user = document.getElementById("loginUser").value.trim();
  let pass = document.getElementById("loginPass").value.trim();
  let msg = document.getElementById("loginMessage");

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let found = users.find(u => u.user === user && u.pass === pass);

  if (found) {
    localStorage.setItem("currentUser", user);
    localStorage.removeItem("avatar");

    msg.style.color = "green";
    msg.innerText = "Đăng nhập thành công!";

    setTimeout(() => {
      closeLogin();
      loadUser();
    }, 500);
  } else {
    msg.innerText = "Sai tài khoản hoặc mật khẩu!";
  }
}

// ======================
// USER UI
// ======================
function loadUser() {
  const loginBtn = document.getElementById("loginBtn");
  const userBox = document.getElementById("userBox");
  const userAvatar = document.getElementById("userAvatar");

  let user = localStorage.getItem("currentUser");
  let avatar = localStorage.getItem("avatar");

  if (!loginBtn || !userBox) return;

  if (user) {
    loginBtn.style.display = "none";
    userBox.style.display = "block";

    userAvatar.src = avatar || "assets/Images/user.png";
  } else {
    loginBtn.style.display = "flex";
    userBox.style.display = "none";
  }
}

function logout() {
  localStorage.removeItem("currentUser");
  localStorage.removeItem("avatar");
  location.reload();
}

// ======================
// POPUP
// ======================
function openLogin() {
  const overlay = document.getElementById("loginOverlay");
  if (overlay) overlay.style.display = "flex";
}

function closeLogin() {
  const overlay = document.getElementById("loginOverlay");
  if (overlay) overlay.style.display = "none";
}

// ======================
// INIT
// ======================
document.addEventListener("DOMContentLoaded", () => {
  loadUser();

  const userBox = document.getElementById("userBox");
  if (userBox) {
    userBox.addEventListener("click", function (e) {
      e.stopPropagation();
      userBox.classList.toggle("active");
    });
  }

  document.addEventListener("click", () => {
    if (userBox) userBox.classList.remove("active");
  });

  const overlay = document.getElementById("loginOverlay");
  if (overlay) {
    overlay.addEventListener("click", function (e) {
      if (e.target === this) closeLogin();
    });
  }
});