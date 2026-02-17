import Image from "next/image";
import Header from "./_components/header";
import HeroSection from "./_components/section/hero";
import ClickSpark from "./_components/clickspark";
export default function Home() {
  return (
    <ClickSpark
      sparkColor='#fff'
      sparkSize={10}
      sparkRadius={15}
      sparkCount={8}
      duration={400}
    >   
       <HeroSection />
    </ClickSpark>
  );
}
