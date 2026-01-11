export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["robots.txt"]),
	mimeTypes: {".txt":"text/plain"},
	_: {
		client: {start:"_app/immutable/entry/start.reE4UU8Y.js",app:"_app/immutable/entry/app.KGE0tYEd.js",imports:["_app/immutable/entry/start.reE4UU8Y.js","_app/immutable/chunks/CtFaJDjM.js","_app/immutable/chunks/DHYB905H.js","_app/immutable/chunks/DvvQIpMN.js","_app/immutable/entry/app.KGE0tYEd.js","_app/immutable/chunks/DHYB905H.js","_app/immutable/chunks/BNv16kj-.js","_app/immutable/chunks/3Tf_IXz7.js","_app/immutable/chunks/DvvQIpMN.js","_app/immutable/chunks/C2eKT569.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 2 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
