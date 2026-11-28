import type { PhotoBulkRequest, PhotoBulkResponse, PhotoBulkResult } from "@/app/lib/photo-bulk-types";

type AdminFetch = (path: string, init?: RequestInit) => Promise<Response>;

async function readBulkResponse(response: Response): Promise<PhotoBulkResponse> {
  try {
    return (await response.json()) as PhotoBulkResponse;
  } catch {
    return { success: false, error: `The server answered with status ${response.status}.` };
  }
}

export async function sendBulkAction(
  adminFetch: AdminFetch,
  request: PhotoBulkRequest,
  init: Pick<RequestInit, "keepalive"> = {},
): Promise<PhotoBulkResult> {
  const response = await adminFetch("/api/admin/photography/bulk", {
    ...init,
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });
  const data = await readBulkResponse(response);
  if (!data.success) throw new Error(data.error);
  return data;
}

export function describeFailure(error: unknown): string {
  return error instanceof Error && error.message ? error.message : "The request didn't reach the server.";
}
