import { Fragment, useState } from 'react';
import { card, muted } from '@/Components/Portal/styles';
import { formatPrice } from '@/Data/FrontEnd/menuData';
import OrderActions from './OrderActions';
import { formatDate } from './OrderCard';
import OrderItems from './OrderItems';

const columns = ['Nomor order', 'Pemesan', 'Jenis', 'Item selesai', 'Total', 'Status'];

export default function OrderTable({ orders, paymentMethods }) {
    const [openId, setOpenId] = useState(null);

    return (
        <div className={`${card} mt-5 overflow-x-auto`}>
            <table className="w-full text-left text-sm">
                <thead className="bg-cafe-surface-soft text-xs uppercase tracking-wider text-cafe-earth dark:bg-cafe-dark-raised dark:text-cafe-tan">
                    <tr>
                        {columns.map((column) => (
                            <th key={column} className="whitespace-nowrap px-5 py-3">
                                {column}
                            </th>
                        ))}
                        <th className="px-5 py-3 text-right">Detail</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-cafe-border/60 dark:divide-cafe-dark-border/50">
                    {orders.map((order) => {
                        const open = openId === order.id;

                        return (
                            <Fragment key={order.id}>
                                <tr>
                                    <td className="whitespace-nowrap px-5 py-3 font-semibold">
                                        {order.code}
                                        <span className={`block text-xs font-normal ${muted}`}>
                                            {formatDate(order.createdAt)}
                                        </span>
                                    </td>
                                    <td className="px-5 py-3">{order.customerName}</td>
                                    <td className="whitespace-nowrap px-5 py-3">{order.typeLabel}</td>
                                    <td className="px-5 py-3">
                                        {order.items.filter((item) => item.isDone).length} /{' '}
                                        {order.items.length}
                                    </td>
                                    <td className="whitespace-nowrap px-5 py-3">
                                        {formatPrice(order.total)}
                                    </td>
                                    <td className="whitespace-nowrap px-5 py-3">
                                        {order.isPaid ? 'Lunas' : order.statusLabel}
                                    </td>
                                    <td className="px-5 py-3 text-right">
                                        <button
                                            type="button"
                                            aria-expanded={open}
                                            aria-label={`Detail order ${order.code}`}
                                            onClick={() => setOpenId(open ? null : order.id)}
                                            className="h-9 w-9 rounded-full hover:bg-cafe-surface dark:hover:bg-cafe-dark"
                                        >
                                            <i
                                                className={`fas ${open ? 'fa-chevron-up' : 'fa-chevron-down'}`}
                                                aria-hidden="true"
                                            />
                                        </button>
                                    </td>
                                </tr>
                                {open && (
                                    <tr>
                                        <td colSpan={columns.length + 1} className="px-5 pb-5">
                                            <OrderItems order={order} />
                                            <div className="mt-3">
                                                <OrderActions
                                                    order={order}
                                                    paymentMethods={paymentMethods}
                                                />
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </Fragment>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
