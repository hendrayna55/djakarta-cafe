<?php

namespace App\Support;

use Symfony\Component\HtmlSanitizer\HtmlSanitizer;
use Symfony\Component\HtmlSanitizer\HtmlSanitizerAction;
use Symfony\Component\HtmlSanitizer\HtmlSanitizerConfig;
use Symfony\Component\HtmlSanitizer\Visitor\AttributeSanitizer\AttributeSanitizerInterface;

/**
 * Membersihkan HTML dari editor teks (variabel tipe 1),
 * sehingga hanya format tulisan yang boleh tersimpan.
 */
class RichText
{
    private const ELEMENTS = [
        'br', 'strong', 'b', 'em', 'i', 'u', 's', 'span', 'ul', 'ol', 'li',
    ];

    private const ALIGNABLE_ELEMENTS = ['p', 'h1', 'h2', 'h3', 'li'];

    public static function clean(string $value): string
    {
        // Teks tanpa tag dibiarkan apa adanya agar "&" tidak berubah menjadi "&amp;"
        if (! preg_match('/<[a-z!\/?]/i', $value)) {
            return $value;
        }

        return (new HtmlSanitizer(self::config()))->sanitize($value);
    }

    private static function config(): HtmlSanitizerConfig
    {
        $config = (new HtmlSanitizerConfig())
            ->defaultAction(HtmlSanitizerAction::Block)
            ->dropElement('script')
            ->dropElement('style')
            ->allowLinkSchemes(['http', 'https', 'mailto', 'tel'])
            ->allowRelativeLinks()
            ->withMaxInputLength(-1);

        foreach (self::ELEMENTS as $element) {
            $config = $config->allowElement($element);
        }

        foreach (self::ALIGNABLE_ELEMENTS as $element) {
            $config = $config->allowElement($element, ['style']);
        }

        return $config
            ->allowElement('a', ['href', 'target'])
            ->forceAttribute('a', 'rel', 'noopener noreferrer')
            ->withAttributeSanitizer(self::textAlignOnly());
    }

    /** Atribut style hanya boleh berisi perataan teks. */
    private static function textAlignOnly(): AttributeSanitizerInterface
    {
        return new class implements AttributeSanitizerInterface
        {
            public function getSupportedElements(): ?array
            {
                return null;
            }

            public function getSupportedAttributes(): ?array
            {
                return ['style'];
            }

            public function sanitizeAttribute(string $element, string $attribute, string $value, HtmlSanitizerConfig $config): ?string
            {
                preg_match('/text-align:\s*(left|center|right|justify)/i', $value, $match);

                return $match ? 'text-align: '.strtolower($match[1]).';' : null;
            }
        };
    }
}
