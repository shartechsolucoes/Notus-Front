import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Seo from "../../components/Seo";
import "./optout.css";

export default function Optout() {
	const [params] = useSearchParams();

	const [email, setEmail] = useState("");
	const [loading, setLoading] = useState(false);
	const [message, setMessage] = useState("");
	const [confirm, setConfirm] = useState(false);

	useEffect(() => {
		AOS.init({ duration: 1200 });

		const emailParam = params.get("email");
		if (emailParam) setEmail(emailParam);
	}, []);

	const handleOptout = async () => {
		if (!email) {
			setMessage("Informe um email válido.");
			return;
		}

		try {
			setLoading(true);
			setMessage("");

			// chamada API
			// await api.post("/newsletter/optout", { email });

			setMessage("Seu email foi removido da newsletter.");
			setConfirm(false);
		} catch {
			setMessage("Não foi possível processar sua solicitação.");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="optout-page">
			<Seo
				title="Cancelar inscrição — Newsletter Móveis de Valor"
				description="Gerencie sua inscrição na newsletter da Móveis de Valor."
				url="https://www.moveisdevalor.com.br/Newsletter/optout"
			/>

			<div className="optout-card" data-aos="fade-up">
				<h1>Cancelar inscrição</h1>

				<p>
					Lamentamos ver você sair. Ao confirmar, seu email será removido
					da nossa lista de comunicação.
				</p>

				<input
					type="email"
					placeholder="Seu email"
					value={email}
					onChange={(e) => setEmail(e.target.value)}
				/>

				{!confirm ? (
					<button onClick={() => setConfirm(true)}>
						Continuar
					</button>
				) : (
					<div className="confirm-section">
						<p>Tem certeza que deseja cancelar?</p>

						<div className="confirm-actions">
							<button
								className="danger"
								disabled={loading}
								onClick={handleOptout}
							>
								{loading ? "Processando..." : "Sim, cancelar"}
							</button>

							<button
								className="secondary"
								onClick={() => setConfirm(false)}
							>
								Voltar
							</button>
						</div>
					</div>
				)}

				{message && <div className="message">{message}</div>}
			</div>
		</div>
	);
}
