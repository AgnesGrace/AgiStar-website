import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/">
      <Image
        src="/logo.png"
        alt="AgiStar logo"
        width={48}
        height={48}
        className="rounded-full"
      />
    </Link>
  );
}
