import { LoadingScreen } from "@/components/pinehills/loading-screen";
import { CustomCursor } from "@/components/pinehills/custom-cursor";
import { SmoothScroll } from "@/components/pinehills/smooth-scroll";
import { Navbar } from "@/components/pinehills/navbar";
import { PageRouter } from "@/components/pinehills/page-router";
import { Footer } from "@/components/pinehills/sections/footer";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <SmoothScroll>
        <div className="relative flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <PageRouter />
          </main>
          <Footer />
        </div>
      </SmoothScroll>
    </>
  );
}
