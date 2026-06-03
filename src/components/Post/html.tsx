import './html.css';
type HtmlContentProps = {
    content: string;
};

// Mapa Wingdings → Unicode (caracteres mais comuns colados do Word).
const WINGDINGS_MAP: Record<string, string> = {
    'ü': '✓',
    'û': '✗',
    'v': '❖',
    'Ø': '●',
    'o': '○',
    '§': '◆',
};

function sanitizeWingdings(html: string): string {
    // Remove spans com font-family Wingdings, convertendo o conteúdo interno.
    return html.replace(
        /<span\b[^>]*font-family:\s*['"]?Wingdings[^>]*>([\s\S]*?)<\/span>/gi,
        (_, inner: string) =>
            inner.replace(/./g, (c) => WINGDINGS_MAP[c] ?? c)
    )
    // Casos sem span: "ü " no início de parágrafos/linhas (colado como texto puro).
    .replace(/(<(?:p|li|div|h[1-6])[^>]*>\s*)ü(\s)/gi, '$1✓$2');
}

export default function HtmlContent({ content }: HtmlContentProps) {
    if (!content) {
        return <p>(Sem conteúdo)</p>;
    }

    return (
        <div
            className="html-content"
            dangerouslySetInnerHTML={{ __html: sanitizeWingdings(content) }}
        />
    );
}
