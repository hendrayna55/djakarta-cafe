export function isHtml(value) {
    return /<\/?[a-z][^>]*>/i.test(String(value ?? ''));
}

/** Membuang tag HTML, misalnya untuk meta tag, tabel, atau input biasa. */
export function toPlainText(value) {
    const text = String(value ?? '');

    if (!isHtml(text)) {
        return text;
    }

    // Beri spasi agar kata di paragraf yang berbeda tidak menempel
    const spaced = text.replace(/<br\s*\/?>|<\/(p|h[1-6]|li)>/gi, '$& ');
    const { body } = new DOMParser().parseFromString(spaced, 'text/html');

    return body.textContent.replace(/\s+/g, ' ').trim();
}
