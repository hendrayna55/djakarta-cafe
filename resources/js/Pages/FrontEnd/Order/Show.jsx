import FrontEndLayout from '@/Layouts/FrontEnd/FrontEndLayout';
import ShowContent from './Sections/ShowContent';

export default function Show({ token, order, ratings }) {
    return (
        <FrontEndLayout title={`Pesanan ${order.code}`}>
            <ShowContent token={token} order={order} ratings={ratings} />
        </FrontEndLayout>
    );
}
