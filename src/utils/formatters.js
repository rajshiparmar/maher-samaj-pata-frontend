export const toGujaratiDigits = (num) => {
  const guj = ['૦', '૧', '૨', '૩', '૪', '૫', '૬', '૭', '૮', '૯'];
  return String(num ?? '').replace(/\d/g, (d) => guj[d]);
};