import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
import {LuMail, LuMap, LuPhone} from "react-icons/lu";
import Seo from "../../components/Seo";
import './contact.css';

export default function Contact() {
	const [email, setEmail] = useState("");
	const [loading, setLoading] = useState(false);
	const [message, setMessage] = useState("");

	useEffect(() => {
		AOS.init({ duration: 1200 });
	}, []);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (!email) {
			setMessage("Informe um email válido");
			return;
		}

		try {
			setLoading(true);
			setMessage("");

			// chamada API aqui
			// await api.post("/newsletter", { email });

			setMessage("Cadastro realizado com sucesso!");
			setEmail("");
		} catch {
			setMessage("Erro ao cadastrar.");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="contact-page">
			<Seo
				title="Contato — Fale com a Móveis de Valor"
				description="Entre em contato com nossa equipe. Sugestões de pauta, parcerias, atendimento comercial e suporte editorial."
				url="https://www.moveisdevalor.com.br/contato"
			/>

			<div className="contact-container">
				{/* HERO */}
				<div className="contact-hero" data-aos="fade-right">
					<p>
						Ficou com dúvida?
					</p>
					<h1>Entre em contato</h1>

					<p>
						Receba em primeira mão conteúdos exclusivos, lançamentos,
						promoções e atualizações importantes do setor moveleiro.
					</p>

					<div className="mail d-flex pt-4">
						<LuMail />
						<p>contato@moveisdevalor.com.br</p>
					</div>
					<div className="phone d-flex pt-2">
						<LuPhone />
						<p>+55 41 99994-0090</p>
					</div>
					<div className="adress d-flex pt-2">
						<LuMap />
						<p>
							Rua Deputado Estefano Mikilita n°125<br/>
							Portão Curitiba/PR
						</p>
					</div>



				</div>

				{/* FORM */}
				<div className="contact-form-card" data-aos="fade-left">
					<form onSubmit={handleSubmit}>
						<input
							type="text"
							placeholder="Nome"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
						/>

						<input
							type="email"
							placeholder="Digite seu melhor email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
						/>

						<input
							type="text"
							placeholder="Empresa"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
						/>

						<button disabled={loading}>
							{loading ? "Enviando..." : "Enviar"}
						</button>
					</form>

					{message && <div className="message">{message}</div>}

					{/* SOCIAL LINKS */}
					<div className="social-section d-none">
						<span>Ou acompanhe nossos canais:</span>

						<div className="social-links">
							<a href="#" target="_blank">Instagram</a>
							<a href="#" target="_blank">LinkedIn</a>
							<a href="https://whatsapp.com/channel/0029Vb6kmHj6LwHfY16P9d2R" target="_blank">WhatsApp</a>
							<a href="#" target="_blank">YouTube</a>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
