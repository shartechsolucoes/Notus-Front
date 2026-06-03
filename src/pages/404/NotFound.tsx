import { Link } from "react-router-dom";
import { LuSearchX, LuHouse } from "react-icons/lu";

import Seo from "../../components/Seo";
import "./notFound.css";

type Props = {
    title?: string;
    message?: string;
    hideSeo?: boolean;
};

export default function NotFound({
    title = "Conteúdo não encontrado",
    message = "A página ou notícia que você procura não existe, foi removida ou o endereço está incorreto.",
    hideSeo = false,
}: Props) {
    return (
        <div className="not-found">
            {!hideSeo && (
                <Seo
                    title="Página não encontrada — Móveis de Valor"
                    description="A página que você procura não foi encontrada. Volte ao início e explore as últimas notícias do setor moveleiro."
                    url="https://www.moveisdevalor.com.br/404"
                />
            )}

            <div className="not-found-icon">
                <LuSearchX />
            </div>

            <h1 className="title">404</h1>
            <h2 className="subtitle">{title}</h2>
            <p className="message">{message}</p>

            <div className="not-found-actions">
                <Link to="/" className="btn-home">
                    <LuHouse />
                    <span>Voltar ao início</span>
                </Link>

                <Link to="/noticias" className="btn-news">
                    Ver notícias
                </Link>
            </div>
        </div>
    );
}
