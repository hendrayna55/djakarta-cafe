const phoneNumber = '6281521941914';

export function getWhatsAppUrl(message, phoneNumber = "6281521941914") {
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

export const defaultConsultationMessage =
    'Halo Kenjipedia, saya ingin berkonsultasi tentang layanan digital.';
