import { ProfileType } from "@/constants/profile";

type TextProps = {
  text: string;
  variant: "colon" | "parentheses";
};
type ItemLinkProps = {
  link?: string;
  children: React.ReactNode;
};
type BlockProps = {
  title: string;
  data: ProfileType[];
  variant?: "colon" | "parentheses";
};

export function Text({ text, variant = "colon" }: TextProps) {
  if (!text) return null;

  return (
    <span className="text-primary-500">
      {variant === "colon" ? ": " : "("}
      {text}
      {variant === "parentheses" && ")"}
    </span>
  );
}

export function ItemLink({ link, children }: ItemLinkProps) {
  if (!link) return <>{children}</>;

  const isEmail = link.includes("@");

  return (
    <a
      href={isEmail ? `mailto:${link}` : link}
      target={isEmail ? undefined : "_blank"}
      rel={isEmail ? undefined : "noopener noreferrer"}
    >
      {children}
    </a>
  );
}

export default function Block({ title, data, variant = "colon" }: BlockProps) {
  return (
    <article className="rounded-[20px] bg-primary-100 p-[20px]">
      <h4 className="font-semibold">{title}</h4>
      <ul className="list-disc pl-5">
        {data.map((item, index) => (
          <li key={index}>
            <ItemLink link={item.link}>
              <h4 className="inline font-semibold mr-[5px]">{item.title}</h4>
              <Text text={item.text} variant={variant} />
            </ItemLink>
          </li>
        ))}
      </ul>
    </article>
  );
}
