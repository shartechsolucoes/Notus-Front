import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import NotFound from "../404/NotFound";

export default function LegacyRedirect() {
    const location = useLocation();
    const navigate = useNavigate();
    const [redirected, setRedirected] = useState(false);

    useEffect(() => {
        const pathname = location.pathname
            .toLowerCase()
            .replace(/\/+/g, "/")
            .replace(/\/$/, "");

        const params = new URLSearchParams(location.search);

        const cleanPath = pathname.replace("/portal", "");

        const redirectMap: Record<string, string> = {
            "/search.php": "/noticias",
            "/feiras-e-eventos.php": "/feiras-e-eventos",
            "/ecommerce.php": "/assine",
            "/mvtv.php": "/mvtv",
            "/revista.php": "/publicacoes",
        };

        // home antiga
        if (
            cleanPath === "/index.php" ||
            cleanPath === "/home.php"
        ) {
            setRedirected(true);
            navigate("/", { replace: true });
            return;
        }

        // notícia antiga
        if (cleanPath === "/noticia.php") {
            const id = params.get("id");

            setRedirected(true);

            if (id) {
                navigate(`/noticia/${id}`, { replace: true });
            } else {
                navigate("/", { replace: true });
            }

            return;
        }

        // redirects simples
        if (redirectMap[cleanPath]) {
            setRedirected(true);
            navigate(redirectMap[cleanPath], { replace: true });
            return;
        }

        // qualquer php legado
        if (cleanPath.endsWith(".php")) {
            setRedirected(true);
            navigate("/", { replace: true });
        }
    }, [location.pathname, location.search, navigate]);

    if (redirected) {
        return null;
    }

    return <NotFound />;
}
