import { NextResponse } from "next/server";

type Body = {
  name: string;
  email: string;
  message: string;
};

export async function POST(req: Request) {
  const { name, email, message } = (await req.json()) as Body;

  const key = process.env.WEB3FORMS_KEY;
  if (!key) {
    return NextResponse.json({ success: false, message: "서버 키가 설정되지 않았습니다." }, { status: 500 });
  }

  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: key,
      subject: `포트폴리오 문의 — ${name}`,
      name,
      email,
      message,
    }),
  });

  const data = (await res.json()) as { success: boolean; message?: string };

  return NextResponse.json(data, { status: res.ok ? 200 : res.status });
}
