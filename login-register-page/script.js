// 切换登录/注册表单显示
function showLogin() {
    document.querySelector('.login-form').style.display = 'block';
    document.querySelector('.register-form').style.display = 'none';
}

function showRegister() {
    document.querySelector('.login-form').style.display = 'none';
    document.querySelector('.register-form').style.display = 'block';
}

// 注册功能
document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault(); // 阻止表单默认提交
    const username = document.getElementById('registerUsername').value;
    const password = document.getElementById('registerPassword').value;

    // 简单验证：密码长度至少6位
    if (password.length < 6) {
        alert('密码长度不能少于6位！');
        return;
    }

    // 检查用户名是否已存在（从localStorage读取）
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const isExist = users.some(user => user.username === username);
    
    if (isExist) {
        alert('该用户名已被注册！');
    } else {
        // 存储新用户信息
        users.push({ username, password });
        localStorage.setItem('users', JSON.stringify(users));
        alert('注册成功！请登录');
        this.reset(); // 清空表单
        showLogin(); // 自动切换到登录页
        console.log('准备跳转');
        window.location.href = 'home.html';
        
    }
});

// 登录功能
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;

    // 读取本地存储的用户信息
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        alert(`登录成功！欢迎您，${username}！`);
        console.log('准备跳转');
        console.log('尝试跳转至home.html'); 
        window.location.href = "home.html"
    } else {
        alert('用户名或密码错误，请重新输入！');
    }
});