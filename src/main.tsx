import { createRoot } from 'react-dom/client';
import './index.css';
import { BrowserRouter, Route, Routes } from 'react-router';
import { publicRoutes } from './routes/PublicRoutes.ts';
import 'bootstrap/dist/css/bootstrap.min.css';
import Layout from './layout/index.tsx';
import 'react-datepicker/dist/react-datepicker.css';
import { HelmetProvider } from 'react-helmet-async'; // 🔹 import

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

createRoot(document.getElementById('root')!).render(
	<HelmetProvider> {/* 🔹 envolve toda a app */}
		<BrowserRouter>
			<Routes>
				<Route element={<Layout />}>
					{publicRoutes.map(({ path, component }) => (
						<Route key={path} path={path} Component={component} />
					))}
				</Route>
			</Routes>
		</BrowserRouter>
	</HelmetProvider>
);
