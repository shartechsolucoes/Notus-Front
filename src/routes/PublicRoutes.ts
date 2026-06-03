import {Index} from '../pages/Index';

import PostEditPreview from '../pages/Post/View/index.tsx';
import PostCategory from '../pages/Post/Category/index.tsx';

import Contact from '../pages/Contact/index.tsx';
import Course from '../pages/Course/index.tsx';
import CourseMestre from '../pages/Course/mestre-marceneiro.tsx';
import CourseRegister from '../pages/Course/register.tsx';
import Puclication from '../pages/Publication/index.tsx';
import PuclicationView from '../pages/Publication/view/index.tsx';
import MVTV from '../pages/MVTV/index.tsx';
import Event from '../pages/Event/index.tsx';
import About from '../pages/About/index.tsx';
import Subscribe from '../pages/Subscribe/index.tsx';
import Advertise from '../pages/Advertise/index.tsx';
import FAQ from '../pages/FAQ/index.tsx';
import LegacyRedirect from "../pages/LegacyRedirect/LegacyRedirect.tsx";

//HUB
import Hub from '../pages/Hub/index.tsx';
import HubAbout from '../pages/Hub/about.tsx';
import HubSpecialist from '../pages/Hub/specialist.tsx';
import PostArticle from '../pages/Hub/article.tsx';

// Newsletter
import NewsletterRegister from '../pages/Newsletter/register.tsx';
import NewsletterOptIN from '../pages/Newsletter/optin.tsx';
import NewsletterOptOUT from '../pages/Newsletter/optout.tsx';
import PrivacyPolicy from '../pages/Newsletter/privacyPolicy.tsx';


export type RouteItem = {
	name: string;
	path: string;
	component: React.ComponentType;
};

export const publicRoutes: RouteItem[] = [
	{
		name: "Index",
		path: "/",
		component: Index,
	},
	{
		name: "IndexAlias",
		path: "/portal",
		component: Index,
	},
	{
		name: 'Categorias',
		path: '/categoria/:categorySlug',
		component: PostCategory,
	},
	{
		name: 'Notícias',
		path: '/noticias',
		component: PostCategory,
	},
	{
		name: 'Notícia',
		path: '/noticia/:id',
		component: PostEditPreview,
	},
	//migração do portal antigo
	{
		name: 'Notícia',
		path: '/portal/:id',
		component: PostEditPreview,
	},
	//Artigos hub
	{
		name: 'Artigos',
		path: '/artigo/:id',
		component: PostArticle,
	},
	{
		name: 'Contato',
		path: '/contato',
		component: Contact,
	},
	{
		name: 'Publicações',
		path: '/Publicacoes',
		component: Puclication,
	},
	{
		name: 'Publicações',
		path: '/Publicacao/:slug/:page?',
		component: PuclicationView,
	},
	{
		name: 'Anuncie',
		path: '/anuncie',
		component: Advertise,
	},
	{
		name: 'Cursos',
		path: '/cursos',
		component: Course,
	},
	{
		name: 'Cursos',
		path: '/ead',
		component: Course,
	},
	{
		name: 'Mestre Marceneiro',
		path: '/curso/mestre-marceneiro',
		component: CourseMestre,
	},
	{
		name: 'Register',
		path: '/curso/cadastro',
		component: CourseRegister,
	},
	{
		name: 'politica de Privacidade',
		path: '/politica-de-privacidade',
		component: PrivacyPolicy,
	},
	{
		name: 'MVTV',
		path: '/mvtv',
		component: MVTV,
	},
	{
		name: 'MVTV Video',
		path: '/mvtv/:videoId',
		component: MVTV,
	},
	{
		name: 'MVTV Video',
		path: '/mvtv/:programaSlug/:videoSlug',
		component: MVTV,
	},
	{
		name: 'Eventos',
		path: '/feiras-e-eventos',
		component: Event,
	},
	{
		name: 'Hub',
		path: '/hub',
		component: Hub,
	},
	{
		name: 'Hub Sobre',
		path: '/hub/sobre',
		component: HubAbout,
	},
	{
		name: 'Hub',
		path: '/hub/autor/:name',
		component: HubSpecialist,
	},
	{
		name: 'sobre',
		path: '/sobre',
		component: About,
	},
	{
		name: 'Newsletter Register',
		path: '/Newsletter/cadastro',
		component: NewsletterRegister,
	},
	{
		name: 'Newsletter OptIN',
		path: '/Newsletter/optin',
		component: NewsletterOptIN,
	},
	{
		name: 'Newsletter OptOUT',
		path: '/Newsletter/optout',
		component: NewsletterOptOUT,
	},
	{
		name: 'Subscribe',
		path: '/assine',
		component: Subscribe,
	},
	{
		name: 'FAQ',
		path: '/faq',
		component: FAQ,
	},
	{
		name: "LegacyRedirect",
		path: "*",
		component: LegacyRedirect,
	},
];
