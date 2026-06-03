import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../api";
import Image from "../../components/Image/image.tsx";
import "./homeArticles.css";

type LatestPost = {
    post_id: number;
    title: string;
    sub_title: string;
    image_id: number | null;
    slug: string | null;
};

type AuthorType = {
    autor_id: number;
    name: string;
    position?: string;
    slug: string;
    image_id: number;
    latest_post: LatestPost | null;
};

export default function HomeArticles() {
    const [authors, setAuthors] = useState<AuthorType[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                setLoading(true);
                const response = await api.get("/specialist");
                setAuthors(response.data);
            } catch (err) {
                console.error("Erro ao carregar artigos do hub:", err);
            } finally {
                setLoading(false);
            }
        };

        load();
    }, []);

    if (loading) {
        return (
            <div className="text-center mt-4">
                <div className="spinner-border text-info" role="status"></div>
                <p>Carregando artigos...</p>
            </div>
        );
    }

    const list = authors.filter((a) => a.latest_post);

    if (list.length === 0) {
        return (
            <div className="col-12 text-center">
                <p>Nenhum artigo encontrado.</p>
            </div>
        );
    }

    const sidebar = list.slice(0, 6);
    const featured = list[6] ?? list[0];
    const grid = list.slice(7, 11);

    return (
        <div className="hub-bbc">

            <aside className="hub-sidebar">
                <h4 className="hub-sidebar-title">Dos nossos especialistas</h4>
                {sidebar.map((author) => {
                    const post = author.latest_post!;
                    return (
                        <Link
                            key={author.autor_id}
                            to={post.slug ? `/${post.slug}` : `/hub/${author.slug}`}
                            className="hub-sidebar-item"
                        >
                            <div className="hub-avatar">
                                <Image image_id={author.image_id} ratio="1/1" />
                            </div>
                            <div className="hub-sidebar-text">
                                <span className="category-label">Especialista</span>
                                <h5>{post.title}</h5>
                                <span className="meta-line">{author.name}</span>
                            </div>
                        </Link>
                    );
                })}
            </aside>

            <div className="hub-main">

                {featured && (
                    <Link
                        to={featured.latest_post!.slug ? `/${featured.latest_post!.slug}` : `/hub/${featured.slug}`}
                        className="hub-featured"
                    >
                        <div className="hub-featured-image">
                            <Image image_id={featured.image_id} ratio="16/10" />
                        </div>
                        <div className="hub-featured-text">
                            <span className="category-label">Especialista</span>
                            <h3>{featured.latest_post!.title}</h3>
                            {featured.latest_post!.sub_title && (
                                <p>{featured.latest_post!.sub_title}</p>
                            )}
                            <span className="meta-line">{featured.name}</span>
                        </div>
                    </Link>
                )}

                <div className="hub-grid">
                    {grid.map((author) => {
                        const post = author.latest_post!;
                        return (
                            <Link
                                key={author.autor_id}
                                to={post.slug ? `/${post.slug}` : `/hub/${author.slug}`}
                                className="hub-grid-item"
                            >
                                <span className="category-label">Especialista</span>
                                <h4>{post.title}</h4>
                                {post.sub_title && (
                                    <p>{post.sub_title}</p>
                                )}
                                <span className="meta-line">{author.name}</span>
                            </Link>
                        );
                    })}
                </div>

            </div>

        </div>
    );
}
