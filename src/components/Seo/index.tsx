import { Helmet } from "react-helmet-async";

type SeoProps = {
    title: string;
    description: string;
    url?: string;
    image?: string;
    type?: "website" | "article";
    noIndex?: boolean;

    // Article only
    publishedTime?: string;
    modifiedTime?: string;
};

const BASE_URL = "https://www.moveisdevalor.com.br";
const DEFAULT_IMAGE = `${BASE_URL}/og-default.jpg`;

export default function Seo({
                                title,
                                description,
                                url = BASE_URL,
                                image = DEFAULT_IMAGE,
                                type = "website",
                                noIndex = false,
                                publishedTime,
                                modifiedTime,
                            }: SeoProps) {
    const fullTitle = title.includes("Móveis de Valor")
        ? title
        : `${title} | Móveis de Valor`;

    return (
        <Helmet>
            {/* Básico */}
            <title>{fullTitle}</title>

            <meta name="description" content={description} />

            <meta
                name="robots"
                content={noIndex ? "noindex, nofollow" : "index, follow"}
            />

            {/* Canonical */}
            <link rel="canonical" href={url} />

            {/* Open Graph */}
            <meta property="og:type" content={type} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={url} />
            <meta property="og:image" content={image} />

            {/* Article extras */}
            {type === "article" && publishedTime && (
                <meta property="article:published_time" content={publishedTime} />
            )}
            {type === "article" && modifiedTime && (
                <meta property="article:modified_time" content={modifiedTime} />
            )}

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
        </Helmet>
    );
}
