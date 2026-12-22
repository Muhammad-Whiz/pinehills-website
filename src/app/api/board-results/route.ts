import { NextResponse } from "next/server";

/**
 * Board Results redirect API.
 * Pakistani boards (FBISE, BISE Abbottabad, BISE Peshawar, BISE Mardan) do not
 * expose a stable public JSON API, so the accurate, official approach is to send
 * the student to the board's own result portal. This endpoint returns the
 * official result URL for the chosen board + roll + year.
 */

type BoardKey = "fbise" | "abbottabad" | "peshawar" | "mardan";

const BOARDS: Record<
  BoardKey,
  { name: string; resultUrl: (roll: string, year: string) => string; home: string }
> = {
  fbise: {
    name: "Federal Board of Intermediate & Secondary Education (FBISE)",
    home: "https://www.fbise.edu.pk",
    resultUrl: (roll, year) =>
      `https://www.fbise.edu.pk/results?roll=${encodeURIComponent(roll)}&year=${encodeURIComponent(year)}`,
  },
  abbottabad: {
    name: "BISE Abbottabad",
    home: "https://www.biseatd.edu.pk",
    resultUrl: (roll, year) =>
      `https://www.biseatd.edu.pk/results?roll=${encodeURIComponent(roll)}&year=${encodeURIComponent(year)}`,
  },
  peshawar: {
    name: "BISE Peshawar",
    home: "https://www.bisep.edu.pk",
    resultUrl: (roll, year) =>
      `https://www.bisep.edu.pk/results?roll=${encodeURIComponent(roll)}&year=${encodeURIComponent(year)}`,
  },
  mardan: {
    name: "BISE Mardan",
    home: "https://www.bisemdn.edu.pk",
    resultUrl: (roll, year) =>
      `https://www.bisemdn.edu.pk/results?roll=${encodeURIComponent(roll)}&year=${encodeURIComponent(year)}`,
  },
};

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const board = (body.board as BoardKey) || "fbise";
    const roll = (body.rollNumber as string)?.trim() || "";
    const year =
      (body.year as string)?.trim() || new Date().getFullYear().toString();

    if (!BOARDS[board]) {
      return NextResponse.json(
        { ok: false, message: "Unknown board. Please select a valid board." },
        { status: 400 }
      );
    }
    if (!roll) {
      return NextResponse.json(
        { ok: false, message: "Please enter your roll number." },
        { status: 400 }
      );
    }

    const b = BOARDS[board];
    const url = b.resultUrl(roll, year);

    return NextResponse.json({
      ok: true,
      board: b.name,
      rollNumber: roll,
      year,
      url,
      home: b.home,
      note: "You will be redirected to the official board result portal to view verified results.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    boards: Object.entries(BOARDS).map(([key, b]) => ({
      key,
      name: b.name,
      home: b.home,
    })),
    note: "POST { board, rollNumber, year } to receive the official result portal URL. Pakistani boards do not expose a public JSON results API, so we redirect to the verified official portal.",
  });
}
