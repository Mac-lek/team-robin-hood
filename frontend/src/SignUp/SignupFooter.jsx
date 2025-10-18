import { FaFacebook, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";




export function SignupFooter() {
  const year = new Date().getFullYear();

  return (
    <footer>
  

      <div className="mx-auto flex max-w-[90%] py-10 flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="text-sm text-[#3A3A3A] text-center md:text-left">
          &copy; {year} C Car Connect Lagos ·{" "}
          <a href="/privacy" className="hover:underline">
            Privacy
          </a>{" "}·{" "}
          <a href="/terms" className="hover:underline">
            Terms
          </a>{" "}·{" "}
          <a href="#" className="hover:underline">
            Sitemap
          </a>
        </div>

        <div className="flex items-center gap-4 justify-center md:justify-end">
          <a
            href="https://facebook.com"
            aria-label="Facebook"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white shadow hover:bg-neutral-50"
          >
            <FaFacebook />
          </a>
          <a
            href="https://x.com"
            aria-label="Twitter"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white shadow hover:bg-neutral-50"
          >
            <FaXTwitter />
          </a>
          <a
            href="https://wa.me/+2347066444053"
            aria-label="WhatsApp"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white shadow hover:bg-neutral-50"
          >
            <FaWhatsapp />
          </a>
          <a
            href="https://youtube.com"
            aria-label="YouTube"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white shadow hover:bg-neutral-50"
          >
            <FaYoutube />
          </a>
        </div>
      </div>
    </footer>
  );
}
