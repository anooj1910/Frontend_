// Dark Mode Toggle
function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
}

// Logout Functionality
document.querySelector('.logout').addEventListener('click', () => {
  alert('Logging out...');
});

// Button Click Handlers
document.querySelector('.new-admission').addEventListener('click', () => {
  alert('Opening new admission form...');
});

document.querySelector('.pending-approvals').addEventListener('click', () => {
  alert('Viewing pending approvals...');
});

document.querySelector('.chat-btn').addEventListener('click', () => {
  alert('Starting chat support...');
});

document.querySelector('.email-btn').addEventListener('click', () => {
  alert('Preparing bulk email...');
});

// Dynamic Date Update
const header = document.querySelector('.header h1');
const currentDate = new Date().toLocaleDateString();
header.textContent = `Welcome, Administrator! - ${currentDate}`;

// Real-time Activity Feed Update
setInterval(() => {
  const feed = document.querySelector('.activity-feed ul');
  const newItem = document.createElement('li');
  newItem.textContent = `New activity: ${Math.random().toString(36).substring(7)}`;
  feed.prepend(newItem);
  if (feed.children.length > 5) {
    feed.removeChild(feed.lastChild);
  }
}, 10000);
