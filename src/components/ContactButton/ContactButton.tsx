"use client";

import { useDisclosure } from "@mantine/hooks";
import { useState } from "react";
import { Button } from "@/ui-kit";
import ConsultationForm from "../ConsultationForm/ConsultationForm";

type ContactButtonProps = {
  title: string;
  variant: "primary" | "accent" | "secondary" | "text";
  requestText?: string | null;
  fullWidth?: boolean;
};

const ContactButton = ({
  title,
  variant,
  requestText,
  fullWidth,
}: ContactButtonProps) => {
  const [opened, { open, close }] = useDisclosure(false);
  const [selectedRequestText, setSelectedRequestText] = useState(requestText);

  const handleOpen = () => {
    setSelectedRequestText(requestText);
    open();
  };

  return (
    <>
      <Button
        variant={variant}
        size={variant === "primary" || variant === "accent" ? "lg" : "md"}
        fullWidth={fullWidth}
        onClick={handleOpen}
      >
        {title}
      </Button>
      <ConsultationForm
        opened={opened}
        onClose={close}
        requestText={selectedRequestText}
      />
    </>
  );
};

export default ContactButton;
