import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import CustomCursor from '@/components/shared/CustomCursor';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
