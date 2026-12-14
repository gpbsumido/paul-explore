import { NextResponse, type NextRequest } from "next/server";
import { withOperatorErrors } from "@/lib/operator-route-errors";
import { loadRestockSession } from "@/lib/operator-bff";

/** A session and its lines. Backs resuming a restock after a reload. */
export const GET = withOperatorErrors(
  async (
    _request: NextRequest,
    { params }: { params: Promise<{ sessionId: string }> },
  ) => {
    const { sessionId } = await params;

    const found = await loadRestockSession(sessionId);
    if (!found) {
      return NextResponse.json(
        { error: "Restock session not found" },
        { status: 404 },
      );
    }
    return NextResponse.json(found);
  },
);
