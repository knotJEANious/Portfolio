import Link from "next/link";
import { Facebook, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-border py-6 bg-[#F7F4F3]">
      <div className="container mx-auto flex items-center justify-between px-4">
        
        <p className="absolute left-1/2 transform -translate-x-1/2 text-sm text-muted-foreground">
          © {new Date().getFullYear()} Cartalaba. All rights reserved.
        </p>

        <div className="ml-auto flex flex-col gap-3 text-sm text-muted-foreground">
          <Link href="https://www.facebook.com/kayren13" target="_blank" className="flex items-center gap-2 hover:text-foreground">
            <Facebook className="h-5 w-5" />
            <span>Facebook</span>
          </Link>
          <Link href="mailto:kcartalaba@gmail.com?subject=Portfolio Inquiry"
                className="flex items-center gap-2 hover:text-foreground">
            <Mail className="h-5 w-5" />
            <span>kcartalaba@gmail.com</span>
          </Link>
          <Link href="tel:09123456789" className="flex items-center gap-2 hover:text-foreground">
            <Phone className="h-5 w-5" />
            <span>09123456789</span>
          </Link>
        </div>

      </div>
    </footer>
  );
}