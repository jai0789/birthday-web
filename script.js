document.addEventListener('DOMContentLoaded', function() {
  const giftBox = document.getElementById('gift-box');
  const wishes = document.getElementById('wishes');
  
  let isOpened = false;
  
  giftBox.addEventListener('click', function() {
    if (!isOpened) {
      wishes.classList.remove('hidden');
      isOpened = true;
      giftBox.style.animation = 'none';
    }
  });
  
  // Optional: Auto-open on mobile after delay
  setTimeout(() => {
    if (window.innerWidth < 768 && !isOpened) {
      wishes.classList.remove('hidden');
      isOpened = true;
    }
  }, 3000);
});
