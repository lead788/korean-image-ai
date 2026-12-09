export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface GenerateImageInput {
	/** 생성 프롬프트, 최대 28,000자 */
	prompt: string;
	/** 표준 이미지 크기, 기본 1024x1024 (1024x1024, 1536x1024, 1024x1536, 1152x864, 864x1152) */
	size?: string;
	/** 출력 포맷 (png, jpeg, webp) */
	output_format?: string;
	/** 배경 방식 (auto, opaque, transparent) */
	background?: string;
	/** 이미지 품질. basic(기본) 40P, advanced(고급) 350P, premium(최고급) 1,400P(장당). 기본 basic (basic, advanced, premium) */
	quality?: string;
	/** 새 이미지의 제품·인물·색감·구도 참고용 이미지 URL */
	reference_image_url?: string;
}
/** AI 이미지 생성 */
export function generateImage(input: GenerateImageInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	generateImage(input: GenerateImageInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof generateImage;
export default main;
