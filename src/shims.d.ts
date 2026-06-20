// Image module shims
declare module '*.jpg';
declare module '*.jpeg';
declare module '*.png';
declare module '*.svg';

// Minimal React and JSX shims to allow TypeScript checking in environments
// where node_modules/@types/react may not be installed (temporary).
declare module 'react' {
	const React: any;
	export default React;
	export function useState<T = any>(initial?: T | (() => T)):
		[T, (value: T | ((prev: T) => T)) => void];
	export function useRef<T = any>(initial?: T): { current: T };
	export function useEffect(cb: () => void | (() => void), deps?: any[]): void;
	export function useCallback<T extends (...args: any[]) => any>(fn: T, deps: any[]): T;
	export function useMemo<T>(fn: () => T, deps: any[]): T;
	export const Fragment: any;
	export const createElement: any;
}

declare module 'react/jsx-runtime' {
	export function jsx(type: any, props?: any): any;
	export function jsxs(type: any, props?: any): any;
	export const Fragment: any;
}

declare module 'lucide-react' {
	export const Camera: any;
	export const Upload: any;
	export const AlertTriangle: any;
	export const CheckCircle: any;
	export const RefreshCw: any;
	export const Footprints: any;
	export const Ban: any;
	export const Check: any;
	export const Info: any;

	// Additional icons used across components
	export const BookOpen: any;
	export const ShieldCheck: any;
	export const Heart: any;
	export const ExternalLink: any;
	export const HelpCircle: any;
	export const Activity: any;
	export const Sparkles: any;
	export const Eye: any;
	export const Droplet: any;
	export const Footprints: any;
	export const CheckCircle2: any;
	export const ChefHat: any;
	export const Mic: any;
	export const MicOff: any;
	export const Volume2: any;
	export const AlertCircle: any;
	export const Send: any;
	export const MessageSquare: any;
	export const User: any;
	export const ShieldAlert: any;
	export const Scissors: any;
	export const MapPin: any;
	export const Phone: any;
	export const Hospital: any;
	export const Award: any;
	export const Map: any;
	export const Shield: any;
	export const ExternalLinkIcon: any;

const _default: any;
export default _default;
}

// Provide a minimal JSX namespace so TSX files compile.
declare global {
	namespace React {
		type ChangeEvent<T = any> = any;
		type FC<P = {}> = (props: P & { children?: any }) => any;
	}

	namespace JSX {
		interface IntrinsicElements {
			[elemName: string]: any;
		}
	}
}
