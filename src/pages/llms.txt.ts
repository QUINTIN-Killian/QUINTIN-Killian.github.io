import type { APIRoute } from "astro";

import { buildLlmsIndex, textResponse } from "../lib/llms";

export const GET: APIRoute = () => textResponse(buildLlmsIndex());
