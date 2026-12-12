import type { Metadata } from "next";
import NextForm from "next/form";
import { ArrowRightIcon } from "@radix-ui/react-icons";

import { Section } from "@/common/layout";
import { Button } from "@/common/button";
import { MagicCard } from "@/common/magic-card";
import { FormLayoutContent } from "@/app/_components/form-layout";
import { LabeledInput } from "@/app/_components/labeled-input";

export const metadata: Metadata = {
  title: "Sign up",
};

export default function SignUpPage() {
  return (
    <Section className="min-h-[calc(100svh-var(--header-height))] justify-center">
      <MagicCard className="mx-auto w-full max-w-xl rounded-xl shadow-md dark:shadow-none">
        <div className="flex flex-col gap-5 p-5">
          <FormLayoutContent
            subtitle="Join the waitlist and we'll email you when your account is ready."
            title="Get started"
          >
            <NextForm
              action={async () => {
                "use server";
                // TODO: store the submission (waitlist / sign-up backend not chosen yet).
              }}
              className="flex flex-col gap-3"
            >
              <LabeledInput
                required
                autoComplete="name"
                label="Name"
                name="name"
                placeholder="Jane Doe"
                type="text"
              />
              <LabeledInput
                required
                autoComplete="email"
                label="Email"
                name="email"
                placeholder="jane@company.com"
                type="email"
              />
              <div className="mt-3 flex items-center justify-between">
                <Button
                  icon={<ArrowRightIcon className="size-5" />}
                  iconSide="right"
                  intent="primary"
                  type="submit"
                >
                  Join the waitlist
                </Button>
              </div>
            </NextForm>
          </FormLayoutContent>
        </div>
      </MagicCard>
    </Section>
  );
}
