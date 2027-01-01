import FrontEndLayout from '@/Layouts/FrontEnd/FrontEndLayout';
import TrackContent from './Sections/TrackContent';

export default function Track({ orders }) {
    return (
        <FrontEndLayout title="Lacak Pesanan">
            <TrackContent orders={orders} />
        </FrontEndLayout>
    );
}
