"use client";

import { toast } from "sonner";

export function notifySuccess(title: string, description?: string) {
  toast.success(title, { description });
}

export function notifyError(title: string, description?: string) {
  toast.error(title, { description });
}

export function notifyWarning(title: string, description?: string) {
  toast.warning(title, { description });
}

export function notifyInfo(title: string, description?: string) {
  toast.info(title, { description });
}

export function notifyConfirm(
  title: string,
  options: {
    description?: string;
    confirmLabel?: string;
    onConfirm: () => void;
  }
) {
  toast(title, {
    description: options.description,
    action: {
      label: options.confirmLabel ?? "Confirm",
      onClick: options.onConfirm,
    },
    cancel: {
      label: "Cancel",
      onClick: () => undefined,
    },
  });
}
