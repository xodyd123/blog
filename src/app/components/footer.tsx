// components/Footer.tsx

import { FaGithub } from "react-icons/fa";
import { AiOutlineMail } from "react-icons/ai"; // Ant Design 아이콘
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="h-[100px] mx-auto  border-t  pt-4 text-center text-sm text-gray-600 dark:text-gray-400 ">
      <div className="mb-4">
        <span>© {new Date().getFullYear()} TaeYong. All rights reserved.</span>
      </div>

      <div className="flex justify-center gap-6 mb-4 ">
        <Link
          href="https://github.com/xodyd123"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="hover:text-black dark:hover:text-white transition-colors"
        >
          <FaGithub size={20} />
        </Link>

        <Link
          href="mailto:gksrmf9186@naver.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="이메일 보내기"
          className="hover:text-black dark:hover:text-white transition-colors"
        >
          <AiOutlineMail size={20} />
        </Link>
      </div>
    </footer>
  );
}
