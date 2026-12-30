import FrontEndLayout from '@/Layouts/FrontEnd/FrontEndLayout';
import OrderContent from './Sections/OrderContent';

export default function Order() {
    return (
        <FrontEndLayout title="Order">
            <OrderContent />
        </FrontEndLayout>
    );
}
