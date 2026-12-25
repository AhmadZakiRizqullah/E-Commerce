// Titik berarti pemisah ribuan: "15.000" adalah lima belas ribu, bukan 15.
export const rupiahPattern = '\\d+|\\d{1,3}(\\.\\d{3})+';
export const rupiahHint = 'Angka saja, misalnya 15000 atau 15.000';

export function parseRupiah(input: unknown) {
  const text = String(input).trim();
  if (text.length > 15 || !new RegExp(`^(${rupiahPattern})$`).test(text)) return null;
  return Number(text.replaceAll('.', ''));
}

export const rupiah = (amount: number) => `Rp ${amount.toLocaleString('id-ID')}`;
