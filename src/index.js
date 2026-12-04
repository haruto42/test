// Cloudflare Worker(到達性・速さテスト用)
// POST が来たら、中身に関係なく、今の時刻をJSONで返す。GET は動作確認用の案内を返す。
// CORS: どのページ(GAS経由のdataURLのページを含む)からでも fetch できるよう、全許可にしている。

const CORS_HEADERS = {
	"Access-Control-Allow-Origin": "*",
	"Access-Control-Allow-Methods": "GET, POST, OPTIONS",
	"Access-Control-Allow-Headers": "Content-Type",
	"Access-Control-Max-Age": "86400",
};

function json(obj, status = 200) {
	return new Response(JSON.stringify(obj), {
		status,
		headers: { "Content-Type": "application/json; charset=utf-8", ...CORS_HEADERS },
	});
}

export default {
	async fetch(request) {
		if (request.method === "OPTIONS") {
			return new Response(null, { status: 204, headers: CORS_HEADERS });
		}
		if (request.method === "POST") {
			return json({ type: "time-ok", time: new Date().toISOString() });
		}
		return json({ type: "info", message: "POSTすると今の時刻を返します。", time: new Date().toISOString() });
	},
};
