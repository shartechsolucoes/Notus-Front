import AOS from 'aos';
import { Link } from "react-router";
import { useEffect, useState } from "react";
import 'aos/dist/aos.css';
import "./home.css";
import ImageLink from "../../components/Image/imageLink.tsx";
import Loading from "../../components/Loading/Loading.tsx";
import { api } from "../../api";
// @ts-ignore
import { Carousel } from "bootstrap";
import HubAuthors from "../../components/HUB/HomeArticles.tsx";
import Banner from "../../components/Banner";
import MVTV from "./mvtv.tsx";
import Publication from "./publication.tsx";
import Seo from "../../components/Seo";

type PostType = {
    post_id: number;
    title: string;
    slug: string;
    sub_title: string;
    autor_id: string;
    image: string;
};

type HomeData = {
    cat1: { posts: PostType[] };
    cat2: { posts: PostType[] };
    cat3: { posts: PostType[] };
    cat4: { posts: PostType[] };
    cat5: { posts: PostType[] };
    cat6: { posts: PostType[] };
    cat7: { posts: PostType[] };
};

export function Index() {

    const [homeData, setHomeData] = useState<HomeData | null>(null);
    const [loading, setLoading] = useState(true);

    // ==========================
    // FETCH — uma única chamada
    // ==========================

    useEffect(() => {
        api.get("/home")
            .then(res => setHomeData(res.data))
            .catch(err => console.error("Erro ao buscar home:", err))
            .finally(() => setLoading(false));
    }, []);

    // ==========================
    // AOS
    // ==========================

    useEffect(() => {
        AOS.init({ duration: 1200 });
    }, []);

    // ==========================
    // CAROUSEL
    // ==========================

    useEffect(() => {
        if (!homeData?.cat1?.posts?.length) return;

        const el = document.getElementById("homeCarousel");
        if (!el) return;

        const carousel = new Carousel(el, {
            interval: 5000,
            ride: "carousel",
            touch: true,
            pause: false,
            wrap: true
        });

        return () => carousel.dispose();

    }, [homeData?.cat1]);

    useEffect(() => {
        if (!homeData?.cat1?.posts?.length) return;

        const carousel = document.getElementById("homeCarousel");
        if (!carousel) return;

        const handler = (e: any) => {
            document.querySelectorAll(".thumb-indicator").forEach(el =>
                el.classList.remove("thumb-active")
            );
            const active = document.querySelectorAll(".thumb-indicator")[e.to] as HTMLElement;
            active?.classList.add("thumb-active");

            document.querySelectorAll(".carousel-dots button").forEach(el =>
                el.classList.remove("active")
            );
            const activeDot = document.querySelectorAll(".carousel-dots button")[e.to] as HTMLElement;
            activeDot?.classList.add("active");
        };

        carousel.addEventListener("slid.bs.carousel", handler);
        return () => carousel.removeEventListener("slid.bs.carousel", handler);

    }, [homeData?.cat1]);

    // ==========================
    // LOADING
    // ==========================

    if (loading) return <Loading />;

    const cat1 = homeData?.cat1?.posts ?? [];
    const cat2 = homeData?.cat2?.posts ?? [];
    const cat3 = homeData?.cat3?.posts ?? [];
    const cat4 = homeData?.cat4?.posts ?? [];
    const cat5 = homeData?.cat5?.posts ?? [];
    const cat6 = homeData?.cat6?.posts ?? [];
    const cat7 = homeData?.cat7?.posts ?? [];

    // ==========================
    // RENDER
    // ==========================

    return (
        <>
            <Seo
                title="Onde o setor moveleiro ganha voz há 25 anos."
                description="As principais notícias, tendências e análises do setor moveleiro."
                url="https://www.moveisdevalor.com.br/"
                image="https://www.moveisdevalor.com.br/assets/logo-moveis-de-valor.png"
            />

            <div className="section">
                <Banner size="top" />
            </div>

            <div className="section emphasis pt-0 p-50">
                <div className="container">
                    <div className="emphasis-grid">

                        <div className="emphasis-hero">
                            <div className="carousel-dots">
                                {cat1.map((item, index) => (
                                    <button
                                        key={item.post_id}
                                        type="button"
                                        data-bs-target="#homeCarousel"
                                        data-bs-slide-to={index}
                                        className={index === 0 ? "active" : ""}
                                        aria-label={`Slide ${index + 1}`}
                                    />
                                ))}
                            </div>

                            <div id="homeCarousel" className="carousel">
                                <div className="carousel-inner">
                                    {cat1.map((item, index) => (
                                        <div
                                            key={item.post_id}
                                            className={`carousel-item ${index === 0 ? "active" : ""}`}
                                        >
                                            <Link to={`/${item.slug}`} className="hero-link">
                                                <div className="hero-image">
                                                    <ImageLink image={item.image} />
                                                    <div className="mask"></div>
                                                    <span className="hero-category">Destaque</span>
                                                    <div className="hero-text">
                                                        <h1>{item.title}</h1>
                                                        {item.sub_title && (
                                                            <p className="hero-sub">{item.sub_title}</p>
                                                        )}
                                                        <span className="hero-meta">há poucos minutos</span>
                                                    </div>
                                                </div>
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="emphasis-cards">
                            {cat3.slice(0, 3).map((item) => (
                                <Link
                                    key={item.post_id}
                                    to={`/${item.slug}`}
                                    className="post-card"
                                >
                                    <div className="post-card-image">
                                        <ImageLink image={item.image} />
                                    </div>
                                    <span className="category-label">Notícia</span>
                                    <h3 className="post-card-title">{item.title}</h3>
                                    {item.sub_title && (
                                        <p className="post-card-sub">{item.sub_title}</p>
                                    )}
                                    <span className="meta-line">há poucos minutos | Notícia</span>
                                </Link>
                            ))}
                        </div>

                        <aside className="emphasis-sidebar">
                            {cat1.slice(0, 5).map((item, index) => (
                                <Link
                                    key={item.post_id}
                                    to={`/${item.slug}`}
                                    className={`sidebar-item ${index === 0 ? "sidebar-active" : ""}`}
                                >
                                    <span className="category-label">Notícia</span>
                                    <h5>{item.title}</h5>
                                    <span className="meta-line">há poucos minutos | Notícia</span>
                                </Link>
                            ))}
                        </aside>

                    </div>
                </div>
            </div>


            {/* INDÚSTRIA */}
            <PostSection title="Indústria" posts={cat3} color="primary" layout="mixed" />

            <div className="section banner">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-12 col-lg-10" data-aos="fade-right">
                            <Banner size="full" slot={0}/>
                        </div>
                    </div>
                </div>
            </div>

            {/* COMÉRCIO */}
            <PostSection title="Comércio" posts={cat2} color="yellow" layout="mixed" />

            <PostSection
                title="Artigos"
                posts={cat6}
                color="mint"
                layout="uniform"
                cta={{ label: "Ver todos os artigos", href: "/artigos" }}
            />

            <div className="section banner">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-12 col-lg-10" data-aos="fade-right">
                            <Banner size="full" slot={1}/>
                        </div>
                    </div>
                </div>
            </div>
            <Publication />

            <div className="section partners p-50">
                <div className="container">
                    <Link to="/hub" className="text-decoration-none">
                        <h2 className="section-title section-title-primary"><strong>Hub de Inteligência Colaborativo</strong></h2>
                    </Link>
                    <HubAuthors />
                </div>
            </div>

            <MVTV />
            <PostSection
                title="Design & Decoração"
                posts={cat7}
                color="blue"
                layout="uniform"
                cta={{ label: "Visitar Design", href: "/categoria/design-decoracao" }}
            />
            {/* ESG */}
            <PostSection title="ESG" posts={cat4} color="primary" layout="mixed" />

            <div className="section banner">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-12 col-lg-10" data-aos="fade-right">
                            <Banner size="full" slot={2}/>
                        </div>
                    </div>
                </div>
            </div>
            <PostSection title="Economia & Mercado" posts={cat5} color="yellow" layout="mixed" />

        </>
    );
}

// ==========================
// COMPONENTE AUXILIAR
// evita repetir o mesmo bloco 3x
// ==========================

function PostSection({
                         title,
                         posts,
                         className = "section industry p-50",
                         color = "primary",
                         layout = "mixed",
                         cta
                     }: {
    title: string;
    posts: PostType[];
    className?: string;
    color?: "primary" | "yellow" | "blue" | "mint";
    layout?: "mixed" | "uniform";
    cta?: { label: string; href: string };
}) {

    if (layout === "uniform") {
        return (
            <div className={className}>
                <div className="container">
                    <div className="section-header">
                        <h2 className={`section-title section-title-${color}`}><strong>{title}</strong></h2>
                        {cta && (
                            <Link to={cta.href} className="section-cta">{cta.label}</Link>
                        )}
                    </div>

                    <div className="post-grid post-grid-uniform">
                        {posts.slice(0, 3).map((item) => (
                            <Link
                                key={item.post_id}
                                to={`/${item.slug}`}
                                className="post-card post-card-uniform"
                            >
                                <div className="post-card-image">
                                    <ImageLink image={item.image} />
                                </div>
                                <span className="category-label">{title} | Notícia</span>
                                <h3 className="post-card-title">{item.title}</h3>
                                {item.sub_title && (
                                    <p className="post-card-sub">{item.sub_title}</p>
                                )}
                                <span className="meta-line">há poucos minutos</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={className}>
            <div className="container">
                <div className="section-header">
                    <h2 className={`section-title section-title-${color}`}><strong>{title}</strong></h2>
                    {cta && (
                        <Link to={cta.href} className="section-cta">{cta.label}</Link>
                    )}
                </div>

                <div className="post-grid">
                    {posts.slice(0, 6).map((item, index) => {
                        const isLarge = index === 2 || index === 5;
                        if (isLarge) {
                            return (
                                <Link
                                    key={item.post_id}
                                    to={`/${item.slug}`}
                                    className="post-card post-card-large"
                                >
                                    <div className="post-card-image">
                                        <ImageLink image={item.image} />
                                        <div className="post-card-mask"></div>
                                    </div>
                                    <span className="category-label">Notícia</span>
                                    <div className="post-card-overlay">
                                        <h3 className="post-card-title">{item.title}</h3>
                                        {item.sub_title && (
                                            <p className="post-card-sub">{item.sub_title}</p>
                                        )}
                                        <span className="meta-line">há poucos minutos</span>
                                    </div>
                                </Link>
                            );
                        }
                        return (
                            <Link
                                key={item.post_id}
                                to={`/${item.slug}`}
                                className="post-card"
                            >
                                <div className="post-card-image">
                                    <ImageLink image={item.image} />
                                </div>
                                <span className="category-label">Notícia</span>
                                <h3 className="post-card-title">{item.title}</h3>
                                {item.sub_title && (
                                    <p className="post-card-sub">{item.sub_title}</p>
                                )}
                                <span className="meta-line">há poucos minutos | Notícia</span>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
