import { TEXT_HEADERS, llmsFull } from "../llms";

export function GET() {
  return new Response(llmsFull(), { headers: TEXT_HEADERS });
}
