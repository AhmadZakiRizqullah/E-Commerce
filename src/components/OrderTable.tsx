'use client';
import { rupiah, rupiahHint, rupiahPattern } from '@/lib/rupiah';

interface Row {
  id: string;
  code: string;
  date: string;
  name: string;
  phone: string;
  address: string;
  items: { name: string; quantity: number }[];
  itemsTotal: number;
  shipping: number | null;
  grandTotal: number;
  paid: boolean;
  status: { label: string; color: string };
  whatsapp: string;
}

interface Props {
  orders: Row[];
  setShipping: (id: string, formData: FormData) => Promise<void>;
  setPaid: (id: string, paid: boolean) => Promise<void>;
}

// Komponen klien, karena tabel server yang panjang dikirim terpotong-potong dan React kadang gagal menampilkan perubahannya.
export default function OrderTable({ orders, setShipping, setPaid }: Props) {
  return (
    <div className="table-responsive">
      <table className="table align-top">
        <thead>
          <tr>
            <th scope="col">Pesanan</th>
            <th scope="col">Pembeli</th>
            <th scope="col">Barang</th>
            <th scope="col" className="text-end">Total</th>
            <th scope="col">Pembayaran</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>
                <strong>{order.code}</strong>
                <br />
                {order.date}
              </td>
              <td>
                {order.name}
                <br />
                {order.phone}
                <br />
                <span style={{ whiteSpace: 'pre-line' }}>{order.address}</span>
              </td>
              <td>
                {order.items.map((item, index) => (
                  <div key={index}>{item.name} × {item.quantity}</div>
                ))}
              </td>
              <td className="text-end text-nowrap">
                {order.shipping !== null && (
                  <div className="text-muted small">
                    Barang {rupiah(order.itemsTotal)}
                    <br />
                    Ongkir {rupiah(order.shipping)}
                  </div>
                )}
                {rupiah(order.grandTotal)}
              </td>
              <td>
                <span className={`badge ${order.status.color}`}>{order.status.label}</span>
                {!order.paid && (
                  <form action={setShipping.bind(null, order.id)} className="mt-2">
                    <label htmlFor={`shipping-${order.id}`} className="form-label small mb-1">Ongkir</label>
                    <div className="input-group input-group-sm flex-nowrap">
                      <span className="input-group-text">Rp</span>
                      <input
                        id={`shipping-${order.id}`}
                        name="shipping"
                        className="form-control"
                        style={{ minWidth: '90px' }}
                        inputMode="numeric"
                        pattern={rupiahPattern}
                        title={rupiahHint}
                        defaultValue={order.shipping?.toLocaleString('id-ID')}
                        required
                      />
                      <button type="submit" className="btn btn-outline-primary">Simpan ongkir</button>
                    </div>
                  </form>
                )}
                {!order.paid && order.shipping !== null && (
                  <a href={order.whatsapp} target="_blank" rel="noreferrer" className="btn btn-sm btn-outline-success mt-2">
                    Kabari lewat WhatsApp
                  </a>
                )}
                {(order.paid || order.shipping !== null) && (
                  <form action={setPaid.bind(null, order.id, !order.paid)}>
                    <button type="submit" className={`btn btn-sm mt-2 ${order.paid ? 'btn-outline-secondary' : 'btn-success'}`}>
                      {order.paid ? 'Batalkan' : 'Tandai dibayar'}
                    </button>
                  </form>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
