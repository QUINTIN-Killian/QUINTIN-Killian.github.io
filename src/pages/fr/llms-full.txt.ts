import type { APIRoute } from "astro";

import { buildLlmsFull, textResponse } from "../../lib/llms";

export const GET: APIRoute = async () => textResponse(await buildLlmsFull("fr"));
