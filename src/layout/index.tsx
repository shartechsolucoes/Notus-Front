import { useCallback, useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";

import Navbar from "../components/Header/index4";
import Footer from "../components/Footer";

import {
	getAnalyticsContext,
	shouldBlockPreviewTracking,
	touchSession,
	useAnalytics,
} from "../hooks/trackEvent";

import useAccessLevelStore from "../stores/accessLevelStore";

import "./index.css";
import "./form.css";

type MenuType = "default" | "transparent" | "simple";

export default function Layout() {
	const {
		handleAccessLevel,
		handleUserId,
		handleUserName,
	} = useAccessLevelStore();

	const { track }  = useAnalytics();
	const location   = useLocation();

	const [menuType, setMenuType] = useState<MenuType>("default");

	// =================================================================
	// USUÁRIO LOCAL — só roda 1x
	// =================================================================

	const initializeUser = useCallback(() => {
		try {
			const accessLevelRaw = localStorage.getItem("accessLevel");
			const userId         = localStorage.getItem("userId");
			const userName       = localStorage.getItem("userName");

			const accessLevel = accessLevelRaw ? Number(accessLevelRaw) : 0;

			handleAccessLevel(Number.isNaN(accessLevel) ? 0 : accessLevel);
			handleUserName(userName ?? "");
			handleUserId(userId ?? "");
		} catch {
			handleAccessLevel(0);
			handleUserName("");
			handleUserId("");
		}
	}, [handleAccessLevel, handleUserId, handleUserName]);

	const userInitRef = useRef(false);

	useEffect(() => {
		if (userInitRef.current) return;
		userInitRef.current = true;

		initializeUser();
	}, [initializeUser]);

	useEffect(() => {
		if ("scrollRestoration" in window.history) {
			window.history.scrollRestoration = "manual";
		}
	}, []);

	useEffect(() => {
		document.documentElement.scrollTop = 0;
		document.body.scrollTop = 0;
	}, [location.pathname]);

	// =================================================================
	// TRACKING — page_view por rota, com dedupe e bloqueio de preview
	// =================================================================

	const lastTrackedRef = useRef<string | null>(null);

	useEffect(() => {
		touchSession();

		if (shouldBlockPreviewTracking(location.search)) return;

		const key = `${location.pathname}${location.search}`;
		if (lastTrackedRef.current === key) return;

		// página anterior: referrer interno (SPA) tem prioridade sobre document.referrer
		const internalReferrer = lastTrackedRef.current
			? `${window.location.origin}${lastTrackedRef.current}`
			: (typeof document !== "undefined" ? document.referrer : "");

		lastTrackedRef.current = key;

		const ctx = getAnalyticsContext({
			search:   location.search,
			referrer: typeof document !== "undefined" ? document.referrer : "",
		});

		track({
			event_type: "page_view",
			event_name: location.pathname + location.search,
			referrer:   internalReferrer || null,
			meta: {
				path:     location.pathname + location.search,
				query:    location.search,
				referrer: internalReferrer || "",
				title:    typeof document !== "undefined" ? document.title : "",
				preview:  false,
			},
			source:       ctx.source,
			utm_source:   ctx.utm_source,
			utm_medium:   ctx.utm_medium,
			utm_campaign: ctx.utm_campaign,
		});
	}, [location.pathname, location.search, track]);

	// =================================================================
	// RENDER
	// =================================================================

	return (
		<div className="layout-wrapper d-flex flex-column min-vh-100">
			<Navbar menuType={menuType} />

			<main className="flex-fill">
				<Outlet context={{ setMenuType }} />
			</main>

			<Footer />
		</div>
	);
}
