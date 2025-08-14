const formTitle = document.getElementById('form-title');
const toggleText = document.getElementById('toggle-text');
const toggleLink = document.getElementById('toggle-link');
const usernameInput = document.getElementById('username');

let isLogin = true;

toggleLink.addEventListener('click', () => {
    isLogin = !isLogin;
    formTitle.textContent = isLogin ? "Login" : "Sign Up";
    toggleText.innerHTML = isLogin 
        ? "Don't have an account? <span id='toggle-link'>Sign Up</span>"
        : "Already have an account? <span id='toggle-link'>Login</span>";
    document.getElementById('toggle-link').addEventListener('click', toggleLinkClick);
});

function toggleLinkClick() {
    toggleLink.click();
}

document.getElementById('auth-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert(`${isLogin ? 'Logging in' : 'Signing up'} with username: ${usernameInput.value}`);
});
