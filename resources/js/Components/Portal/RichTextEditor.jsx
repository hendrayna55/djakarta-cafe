import Quill from 'quill';
import 'quill/dist/quill.snow.css';
import { useEffect, useRef } from 'react';
import { isHtml } from '@/utils/Global/richText';

// Perataan disimpan sebagai style="text-align: ..." agar tampil tanpa CSS milik Quill
Quill.register(Quill.import('attributors/style/align'), true);

const TOOLBAR = [
    [{ header: [1, 2, 3, false] }],
    ['bold', 'italic', 'underline', 'strike'],
    [{ list: 'ordered' }, { list: 'bullet' }],
    [{ align: '' }, { align: 'center' }, { align: 'right' }, { align: 'justify' }],
    ['link'],
    ['clean'],
];

const FORMATS = ['header', 'bold', 'italic', 'underline', 'strike', 'list', 'align', 'link'];

function toHtml(quill) {
    if (quill.getText().trim() === '') {
        return '';
    }

    // Quill 2 mengubah semua spasi menjadi &nbsp; sehingga teks tidak bisa turun baris
    return quill.getSemanticHTML().replaceAll('&nbsp;', ' ');
}

export default function RichTextEditor({ label, value, onChange }) {
    const wrapper = useRef(null);
    const initialValue = useRef(value);
    const onChangeRef = useRef(onChange);

    onChangeRef.current = onChange;

    useEffect(() => {
        const container = wrapper.current;
        const editor = container.appendChild(document.createElement('div'));
        const quill = new Quill(editor, {
            theme: 'snow',
            bounds: container,
            formats: FORMATS,
            modules: { toolbar: TOOLBAR },
        });
        const text = String(initialValue.current ?? '');

        if (isHtml(text)) {
            quill.setContents(quill.clipboard.convert({ html: text }), 'silent');
        } else {
            quill.setText(text, 'silent');
        }

        quill.history.clear();
        quill.root.setAttribute('aria-label', label);
        quill.on('text-change', () => onChangeRef.current(toHtml(quill)));

        // Toolbar dibuat Quill di luar editor, jadi seluruh isi wrapper dibersihkan
        return () => {
            container.innerHTML = '';
        };
    }, [label]);

    return <div ref={wrapper} className="rich-editor mt-1.5" />;
}
