// Nildiv Creations — WhatsApp composer
document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.composer-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const name = form.querySelector('[name="name"]').value.trim();
    const type = form.querySelector('[name="type"]').value;
    const size = form.querySelector('[name="size"]').value.trim();
    const notes = form.querySelector('[name="notes"]').value.trim();
    const recipient = form.querySelector('[name="recipient"]').value;

    let msg = `Hi${name ? ' ' + name : ''}! I'd like to commission a piece.\n\n`;
    msg += `Piece: ${type}`;
    if (size) msg += `\nSize/Colors: ${size}`;
    if (notes) msg += `\nNotes: ${notes}`;

    const phone = recipient === 'divija' ? '919740328143' : '917204766872';
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener');
  });
});
