'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	generateImage: { path: "/rest/image-generation/generate", method: "POST" },
};

/** AI 이미지 생성 */
function generateImage(input, options) {
	return request(OPS.generateImage, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		generateImage: bind(generateImage),
	};
}

module.exports = generateImage;
module.exports.default = generateImage;
Object.assign(module.exports, { generateImage, createClient, ApickError });
