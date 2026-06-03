import { LuFacebook, LuInstagram, LuLinkedin } from "react-icons/lu";
import { FaYoutube } from "react-icons/fa";
import './styles.css';

export default function Footer() {
	return (
		<footer className="site-footer">
			<div className="container">
				<div className="footer-grid">

					<div className="footer-brand">
						<h3 className="footer-explore">Explore o portal</h3>
						<div className="footer-social">
							<a href="https://www.facebook.com/MoveisdeValor" aria-label="Facebook"><LuFacebook /></a>
							<a href="https://www.instagram.com/moveisdevalor/" aria-label="Instagram"><LuInstagram /></a>
							<a href="https://www.linkedin.com/company/revistamoveisdevalor/" aria-label="LinkedIn"><LuLinkedin /></a>
							<a href="https://www.youtube.com/user/moveisdevalor" aria-label="YouTube"><FaYoutube /></a>
						</div>
					</div>

					<nav className="footer-nav">
						<div className="footer-nav-row footer-nav-primary">
							<a href="/">Home</a>
							<a href="/noticias">Notícias</a>
							<a href="/publicacoes">Revistas</a>
							<a href="/mvtv">MVTV</a>
							<a href="/hub">HUB</a>
							<a href="/feiras-e-eventos">Eventos</a>
							<a href="/cursos">Cursos</a>
							<a href="/anuncie">Anuncie</a>
						</div>
						<div className="footer-nav-row footer-nav-secondary">
							<a href="/sobre">Sobre</a>
							<a href="/contato">Contato</a>
							<a href="/faq">FAQ</a>
							<a href="/Newsletter/cadastro">Newsletter</a>
							<a href="https://www.anuariodecolchoes.com.br/">Anuário de Colchões</a>
							<a href="https://www.impulso.net.br/">Instituto Impulso</a>
						</div>
					</nav>

					<div className="footer-copy">
						<p>© 2026 Móveis de Valor. Todos os direitos reservados. IntelligenceGroup.</p>
					</div>

				</div>
			</div>
		</footer>
	);
}
