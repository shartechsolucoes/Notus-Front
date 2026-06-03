import axios from 'axios';
import { getTrackingHeaders } from '../hooks/trackEvent';

export const api = axios.create({
	baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use((config) => {
	const token = localStorage.getItem('token');

	if (token) {
		config.headers.set('Authorization', `Bearer ${token}`);
	}

	if (typeof window !== 'undefined') {
		const trackingHeaders = getTrackingHeaders(window.location.search);

		Object.entries(trackingHeaders).forEach(([key, value]) => {
			if (value) {
				config.headers.set(key, value);
			}
		});
	}

	return config;
});