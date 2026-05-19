"use client";

import { AlertCircle, CheckCircle2 } from "lucide-react";

type FeedbackAlertProps = {
  type: "error" | "success";
  message: string;
};

export function FeedbackAlert({ type, message }: FeedbackAlertProps) {
  const isError = type === "error";

  return (
    <div
      role="alert"
      className={`alert animate-fade-in shadow-sm ${isError ? "alert-error" : "alert-success"}`}
    >
      {isError ? (
        <AlertCircle className="h-5 w-5 shrink-0" aria-hidden />
      ) : (
        <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden />
      )}
      <span className="text-sm">{message}</span>
    </div>
  );
}
