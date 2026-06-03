import { api } from '../../../api';
import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate, Link } from "react-router-dom";
import './index.css';

import PostThumbnail from "../../../components/Image/image.tsx";
import LoadingSkeleton from "../../../components/Loading/LoadingSkeleton";
import Seo from "../../../components/Seo";

type PublicationType = {
	fn_revista_id: number;
	fc_status: string;
	fn_revista: string;
	fn_capa_id: number;
	fc_link_on: string;
	fn_edicao: number;
	fd_cadastro: string;
	slug: string | null;
};

type ApiResponse = {
	data: PublicationType[];
	meta: {
		total: number;
		page: number;
		limit: number;
		totalPages: number;
	};
};

export default function PublicationPage() {

	// ✅ slug vem do useParams — rota deve ser /publicacao/:slug
	const { slug, page } = useParams<{ slug: string; page?: string }>();
	const navigate = useNavigate();

	const [current, setCurrent] = useState<PublicationType | null>(null);
	const [related, setRelated] = useState<PublicationType[]>([]);
	const [loading, setLoading] = useState(true);

	function getRevistaTipo(fn_revista: string): string {
		switch (fn_revista) {
			case "1": return "Móveis de Valor";
			case "2": return "MVDecor";
			case "3": return "Norte & Nordeste";
			case "4": return "Planejados&Cia";
			case "5": return "100% PDV";
			case "6": return "Anuário";
			default: return "Revista não identificada";
		}
	}

	const fetchData = useCallback(async () => {
		if (!slug) return;

		setLoading(true);

		try {
			// ✅ bate no slugRouter com o slug completo
			const { data: currentData } = await api.get<PublicationType | { redirect: boolean; to: string }>(
				`/publicacao/${slug}`
			);

			// ✅ trata redirect transparente
			if ('redirect' in currentData && currentData.redirect) {
				navigate(currentData.to, { replace: true });
				return;
			}

			const publication = currentData as PublicationType;

			if (!publication) {
				setCurrent(null);
				setRelated([]);
				return;
			}

			setCurrent(publication);

			// busca relacionadas da mesma revista
			const { data: relatedRes } = await api.get<ApiResponse>('/publications', {
				params: {
					fn_revista: publication.fn_revista,
					page: 1,
					limit: 7
				}
			});

			const list = Array.isArray(relatedRes?.data) ? relatedRes.data : [];

			// remove a atual da lista
			setRelated(list.filter(item => item.fn_revista_id !== publication.fn_revista_id));

		} catch (error) {
			console.error("Erro ao carregar publicação:", error);
			setCurrent(null);
			setRelated([]);
		} finally {
			setLoading(false);
		}
	}, [slug]);

	function buildIframeSrc(baseUrl: string): string {
		if (!baseUrl) return baseUrl;

		if (page && !isNaN(Number(page))) {
			// garante barra final antes de concatenar
			const normalized = baseUrl.endsWith("/")
				? baseUrl
				: `${baseUrl}/`;

			return `${normalized}${page}/`;
		}

		return baseUrl;
	}

	useEffect(() => {
		fetchData();
	}, [fetchData]);

	if (loading) return <LoadingSkeleton />;

	if (!current) return <div className="container mt-5">Publicação não encontrada</div>;

	return (
		<>
			<Seo
				title={`${getRevistaTipo(current.fn_revista)} - Edição ${current.fn_edicao}`}
				description={`Leia a edição ${current.fn_edicao} da ${getRevistaTipo(current.fn_revista)} no Móveis de Valor.`}
				url={`https://www.moveisdevalor.com.br/${current.slug ?? `publicacao/${current.fn_revista_id}`}`}
				image={`https://apiv2.moveisdevalor.com.br/images/${current.fn_capa_id}`}
				type="article"
			/>
			<script type="application/ld+json">
				{JSON.stringify({
					"@context": "https://schema.org",
					"@type": "CreativeWork",

					name: `${getRevistaTipo(current.fn_revista)} - Edição ${current.fn_edicao}`,

					description: `Edição ${current.fn_edicao} da ${getRevistaTipo(current.fn_revista)}.`,

					datePublished: current.fd_cadastro,

					url: `https://www.moveisdevalor.com.br/${current.slug ?? `publicacao/${current.fn_revista_id}`}`,

					image: `https://apiv2.moveisdevalor.com.br/images/${current.fn_capa_id}`,

					publisher: {
						"@type": "Organization",
						name: "Móveis de Valor",
						logo: {
							"@type": "ImageObject",
							url: "https://www.moveisdevalor.com.br/logo.png"
						}
					}
				})}
			</script>

			<div className="container mt-5">

				{/* HEADER */}
				<div className="d-md-flex justify-content-between align-items-center">
					<h1 className="title-magazine">
						{getRevistaTipo(current.fn_revista)} - Edição {current.fn_edicao}
					</h1>
					<div className="d-flex gap-2">
						<a href="/assine" className="btn">Assine</a>
						<a href="/anuncie" className="btn">Anuncie</a>
					</div>
				</div>

				{/* IFRAME */}
				{current.fc_link_on && (
					<div className="row publication mt-4">
						<iframe
							src={buildIframeSrc(current.fc_link_on)}
							id="iframe"
							width="100%"
							height="600"
							style={{ border: "none" }}
							loading="lazy"
							referrerPolicy="no-referrer"
						/>
					</div>
				)}

				{/* RELACIONADAS */}
				<div className="row publication mt-5">
					<h2>Últimas Edições</h2>
					{related.length > 0 ? (
						related.map((publication) => (
							<div className="col-2 mb-3" key={publication.fn_revista_id}>
								{/* ✅ usa slug da API — fallback para ID se slug não existir */}
								<Link to={`/${publication.slug ?? `publicacao/${publication.fn_revista_id}`}`}>
									<PostThumbnail
										image_id={publication.fn_capa_id}
										ratio="3/4"
									/>
									<h5 className="subtitle">
										{getRevistaTipo(publication.fn_revista)} Ed.{publication.fn_edicao}
									</h5>
								</Link>
							</div>
						))
					) : (
						<p>Nenhuma revista relacionada encontrada.</p>
					)}
				</div>

			</div>
		</>
	);
}
