import FrontEndLayout from '@/Layouts/FrontEnd/FrontEndLayout';
import OrderContent from './Sections/OrderContent';

export default function Order({ productId = null, existingOrder = null, acceptingOrders }) {
    return (
        <FrontEndLayout title={existingOrder ? 'Tambah Menu' : 'Order'}>
            <OrderContent
                productId={productId}
                existingOrder={existingOrder}
                acceptingOrders={acceptingOrders}
            />
        </FrontEndLayout>
    );
}
