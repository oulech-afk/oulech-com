import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" aria-label="Oulech">
      <Image
        src="/images/branding/logo-oulech.png"
        alt="Oulech"
        width={92}
        height={30}
        priority
      />
    </Link>
  );
}