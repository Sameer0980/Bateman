const card = document.getElementById('businessCard');
const wrapper = document.querySelector('.card-wrapper');

if (card && wrapper) {
  let isFlipped = false;

  const resetTilt = () => {
    card.style.transform = isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)';
    card.classList.remove('is-tilting');
  };

  wrapper.addEventListener('mousemove', (event) => {
    const rect = wrapper.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 20;
    const rotateX = ((y / rect.height) - 0.5) * -20;
    card.classList.add('is-tilting');
    const flipRotation = isFlipped ? 180 : 0;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY + flipRotation}deg)`;
  });

  wrapper.addEventListener('mouseleave', resetTilt);

  wrapper.addEventListener('click', (event) => {
    if (event.target.closest('[contenteditable="true"]')) {
      return;
    }
    isFlipped = !isFlipped;
    card.classList.toggle('is-flipped', isFlipped);
    resetTilt();
  });

  wrapper.querySelectorAll('[contenteditable="true"]').forEach((field) => {
    field.addEventListener('focus', () => {
      card.classList.add('is-flipped');
      isFlipped = true;
    });
  });
}