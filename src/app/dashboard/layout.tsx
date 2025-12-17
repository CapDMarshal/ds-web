import Footer from "@/components/Footer";
import NavbarDash from "@/components/NavbarDash";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <NavbarDash/>
      {children}
      <Footer />
    </>
  );
}