import { TEXT_HEADERS, llmsSummary } from "../llms";

export function GET() {
  return new Response(llmsSummary(), { headers: TEXT_HEADERS });
}
