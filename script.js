// Welcome popup disappears after 1.5 seconds
window.addEventListener('load', () => {
  setTimeout(() => {
    const popup = document.getElementById('welcomePopup');
    if(popup) popup.style.display = 'none';
  }, 1500);
});

// TOC Button toggle
const tocBtn = document.getElementById('tocBtn');
const tocMenu = document.getElementById('tocMenu');
tocBtn.addEventListener('click', () => {
  tocMenu.style.display = tocMenu.style.display === 'flex' ? 'none' : 'flex';
});
