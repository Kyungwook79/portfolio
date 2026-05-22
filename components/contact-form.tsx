"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";
type ApiResponse = { success: boolean; message?: string };

const inputBase =
  "w-full rounded-xl border border-[#ededed] bg-white px-4 py-3 text-sm text-[#2d2a35] placeholder-[#b0a9bb] outline-none transition-all focus:border-violet-400 focus:ring-2 focus:ring-violet-200 disabled:opacity-50";

export default function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await res.json()) as ApiResponse;

      if (data.success) {
        setStatus("success");
        setValues({ name: "", email: "", message: "" });
      } else {
        setErrorMsg(data.message ?? "알 수 없는 오류가 발생했습니다.");
        setStatus("error");
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "네트워크 오류가 발생했습니다.");
      setStatus("error");
    }
  };

  const isLoading = status === "loading";

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-3 py-10 text-center">
        <span className="text-3xl">✉️</span>
        <p className="text-base font-semibold text-[#2d2a35]">메시지를 보냈습니다!</p>
        <p className="text-sm text-[#6b6478]">빠른 시일 내에 답장드릴게요.</p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-4 text-xs font-medium text-violet-500 underline underline-offset-2 hover:text-violet-700"
        >
          다시 보내기
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {/* 이름 / 이메일 */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-xs font-medium text-[#6b6478]">
            이름
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="홍길동"
            value={values.name}
            onChange={handleChange}
            disabled={isLoading}
            className={inputBase}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-xs font-medium text-[#6b6478]">
            이메일
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="hello@example.com"
            value={values.email}
            onChange={handleChange}
            disabled={isLoading}
            className={inputBase}
          />
        </div>
      </div>

      {/* 메시지 */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-xs font-medium text-[#6b6478]">
          메시지
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="프로젝트 문의나 협업 제안을 자유롭게 남겨주세요."
          value={values.message}
          onChange={handleChange}
          disabled={isLoading}
          className={`${inputBase} resize-none`}
        />
      </div>

      {/* 에러 메시지 */}
      {status === "error" && (
        <p className="text-xs text-red-500">
          오류: {errorMsg || "전송에 실패했습니다. 잠시 후 다시 시도해주세요."}
        </p>
      )}

      {/* 보내기 버튼 */}
      <div className="flex justify-end pt-1">
        <button
          type="submit"
          disabled={isLoading}
          className="relative inline-flex min-w-[100px] items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-violet-600 to-pink-600 px-8 py-3 text-sm font-semibold text-white shadow-md transition-all hover:brightness-110 hover:shadow-lg active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <svg
                className="h-4 w-4 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8H4z"
                />
              </svg>
              전송 중…
            </span>
          ) : (
            "보내기"
          )}
        </button>
      </div>
    </form>
  );
}
