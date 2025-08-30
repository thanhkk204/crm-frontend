export function hexToRgba(hex: string, alpha = 0.5) {
  // Loại bỏ dấu #
  hex = hex.replace(/^#/, '');

  // Nếu dạng rút gọn như #f00 thì mở rộng thành #ff0000
  if (hex.length === 3) {
    hex = hex
      .split('')
      .map(c => c + c)
      .join('');
  }

  const r = Number.parseInt(hex.substring(0, 2), 16);
  const g = Number.parseInt(hex.substring(2, 4), 16);
  const b = Number.parseInt(hex.substring(4, 6), 16);

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
