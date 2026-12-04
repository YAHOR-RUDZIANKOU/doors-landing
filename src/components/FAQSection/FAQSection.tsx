"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import { karuselContact, mandarinContact } from "@/data/salonContacts";
import { Box, Container, Flex, Link, Section, Stack, Text, Title } from "@/ui-kit";
import { faq } from "./faq";
import classes from "./FAQSection.module.css";

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const listId = useId();

  return (
    <Section tone="subtle" aria-labelledby="faq-heading">
      <Container>
        <Flex direction={{ base: "column", md: "row" }} gap="xl">
          <Stack gap="sm" flex={{ md: 1 }} miw={0}>
            <Title id="faq-heading" order={2}>
              Частые вопросы
            </Title>
            <Text tone="muted" maw={290}>
              Не нашли ответ — позвоните, ответим за пару минут.
            </Text>
            <Stack gap={4} align="flex-start">
              {[mandarinContact, karuselContact].map(({ phone, tel }) => (
                <Link key={tel} href={`tel:${tel}`} tone="accent" ff="monospace" fw={700}>
                  {phone}
                </Link>
              ))}
            </Stack>
          </Stack>

          <Box
            component="ul"
            className={classes.list}
            flex={{ md: 2 }}
            miw={0}
            m={0}
            p={0}
          >
            {faq.map(({ question, answer }, index) => {
              const isOpen = openIndex === index;
              const answerId = `${listId}-answer-${index}`;

              return (
                <li key={question} className={classes.item}>
                  <button
                    type="button"
                    className={classes.question}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() =>
                      setOpenIndex((current) => (current === index ? null : index))
                    }
                  >
                    {question}
                    <ChevronDown
                      size={16}
                      className={classes.chevron}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id={answerId}
                    className={classes.answer}
                    data-open={isOpen}
                    aria-hidden={!isOpen}
                  >
                    <div className={classes.answerContent}>
                      <Text tone="muted" fz="sm" pb="md">
                        {answer}
                      </Text>
                    </div>
                  </div>
                </li>
              );
            })}
          </Box>
        </Flex>
      </Container>
    </Section>
  );
};

export default FAQSection;
