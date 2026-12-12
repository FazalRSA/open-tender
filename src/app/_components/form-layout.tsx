import { buttonFragment } from "@/lib/basehub/fragments";
import { fragmentOn } from "basehub";
import { Pump } from "basehub/react-pump";
import { RichText, type RichTextProps } from "basehub/react-rich-text";
import Image from "next/image";
import Link, { type LinkProps } from "next/link";

export const formWrapperFragment = fragmentOn("FormWrapperComponent", {
  title: true,
  subtitle: {
    json: {
      content: true,
    },
  },
  cta: buttonFragment,
});

export async function FormLayout({
  children,
  title,
  subtitle,
}: {
  title: string;
  subtitle: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-5 rounded-xl border border-surface-secondary bg-surface-primary p-5 shadow-md dark:border-dark-border dark:bg-dark-surface-secondary dark:shadow-none">
      <FormLayoutContent subtitle={subtitle} title={title}>
        {children}
      </FormLayoutContent>
    </div>
  );
}

/**
 * The form's header (logo, title, subtitle) and body, without the card around them.
 * Use it inside another frame, such as MagicCard.
 */
export async function FormLayoutContent({
  children,
  title,
  subtitle,
}: {
  title: string;
  subtitle: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="flex flex-col gap-3">
        <Pump
          queries={[
            {
              site: {
                settings: {
                  logoLite: {
                    url: true,
                    width: true,
                    height: true,
                  },
                },
              },
            },
          ]}
        >
          {async ([
            {
              site: {
                settings: { logoLite },
              },
            },
          ]) => {
            "use server";

            return (
              <Image
                priority
                alt="Logo"
                className="size-8 self-start"
                height={logoLite.height}
                src={logoLite.url}
                width={logoLite.width}
              />
            );
          }}
        </Pump>
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-medium">{title}</h1>
          <div className="text-sm text-text-secondary dark:text-dark-text-secondary">
            {subtitle}
          </div>
        </div>
      </header>
      {children}
    </>
  );
}

export function RichTextFormWrapper({ children }: RichTextProps) {
  return (
    <RichText
      components={{
        a: CustomAnchor,
      }}
    >
      {children}
    </RichText>
  );
}

function CustomAnchor({
  children,
  ...props
}: React.AllHTMLAttributes<HTMLAnchorElement> & LinkProps) {
  return (
    <Link className="text-accent-500 hover:underline" {...props}>
      {children}
    </Link>
  );
}
