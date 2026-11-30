import clsx from "clsx";
import Link from "next/link";

type Props = {
  buttonText: string | null;
  className?: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
};

const buttonClassName = clsx(
  "rounded-xl bg-orange-600 px-5 py-4 text-center text-xl font-bold uppercase tracking-wide text-white transition-colors duration-200 ease-out hover:bg-orange-700 active:bg-orange-800 md:text-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
);

export default function Button({ buttonText, className, href, onClick }: Props) {
  const classes = clsx(buttonClassName, className);

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {buttonText}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={classes}
      disabled={!buttonText}
    >
      {buttonText}
    </button>
  );
}
