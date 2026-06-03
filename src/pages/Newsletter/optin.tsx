import AOS from 'aos';
import {useEffect} from "react";
import Seo from "../../components/Seo";

export default function Register() {
	useEffect(() => {
		AOS.init({ duration: 1200 });
	}, []);
	return (
		<>
			<Seo
				title="Confirmação de cadastro — Newsletter Móveis de Valor"
				description="Confirme sua inscrição na newsletter do setor moveleiro."
				url="https://www.moveisdevalor.com.br/Newsletter/optin"
			/>
		</>
	);
}
