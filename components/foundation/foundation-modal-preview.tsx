"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

export type FoundationModalPreviewProps = {
  trigger: string;
  title: string;
  description: string;
  body: string;
  closeLabel: string;
};

export function FoundationModalPreview({
  trigger,
  title,
  description,
  body,
  closeLabel,
}: FoundationModalPreviewProps) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setOpen(true)}>{trigger}</Button>
      <Modal
        open={open}
        onOpenChange={setOpen}
        closeLabel={closeLabel}
        title={title}
        description={description}
      >
        <p className="font-sans text-body text-muted">{body}</p>
      </Modal>
    </div>
  );
}
