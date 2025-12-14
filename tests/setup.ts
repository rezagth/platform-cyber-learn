import '@testing-library/jest-dom'
// Polyfill Web Animations API minimal surface used by Base UI scroll-area
// JSDOM doesn't implement Element.getAnimations; mock to return empty array.
if (typeof (globalThis as any).Element !== 'undefined') {
	const proto = (globalThis as any).Element.prototype as any
	if (proto && typeof proto.getAnimations !== 'function') {
		proto.getAnimations = function () { return [] }
	}
}

// requestAnimationFrame polyfill for components relying on animations
if (typeof (globalThis as any).requestAnimationFrame !== 'function') {
	;(globalThis as any).requestAnimationFrame = (cb: FrameRequestCallback) => setTimeout(() => cb(performance.now()), 16) as unknown as number
}
