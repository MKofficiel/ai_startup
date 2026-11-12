import Image from "next/image";
import Link from "next/link";

function Header() {
  return (
    <header className='  bg-red-500 h-[68px] flex items-center'>
      <div className=' px-[17.5px] py-[13px] '>
        <Link href=''>
          <Image src='/Logo.svg' width={38} height={38} alt='logo' />
        </Link>
      </div>
    </header>
  );
}

export default Header;
