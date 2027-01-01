import { card, heading, muted } from '@/Components/Portal/styles';
import { formatPrice } from '@/Data/FrontEnd/menuData';
import OrderActions from './OrderActions';
import OrderItems from './OrderItems';

export const formatDate = (date) =>
    new Date(date).toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' });

export default function OrderCard({ order, paymentMethods }) {
    return (
        <article className={`${card} p-6`}>
            <header className="flex items-start justify-between gap-4">
                <div>
                    <p className={`${heading} text-2xl text-cafe-secondary dark:text-cafe-secondary-light`}>
                        {order.code}
                    </p>
                    <p className="mt-1 font-semibold">{order.customerName}</p>
                    <p className={`text-sm ${muted}`}>{order.typeLabel}</p>
                </div>
                <div className="text-right">
                    <span className="rounded-full bg-cafe-selection px-3 py-1 text-xs font-semibold text-cafe-secondary-dark dark:bg-cafe-dark-selection dark:text-cafe-tan">
                        {order.statusLabel}
                    </span>
                    <p className={`mt-2 text-xs ${muted}`}>{formatDate(order.createdAt)}</p>
                </div>
            </header>

            <OrderItems order={order} />

            <footer className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <strong>{formatPrice(order.total)}</strong>
                <OrderActions order={order} paymentMethods={paymentMethods} />
            </footer>
        </article>
    );
}
