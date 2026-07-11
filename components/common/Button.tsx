import Link from "next/link";

interface Props {
  title: string;

  href: string;
}

export default function Button({
  title,

  href,
}: Props) {
  return (
    <Link href={href} className="btn btn-primary">
      {title}
    </Link>
  );
}
