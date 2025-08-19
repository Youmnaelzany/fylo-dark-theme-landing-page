import Image from "next/image";

import { Button } from "./ui/button";
import Wrapper from "./Wrapper";

const Main = () => {
  return (
    <section className="">
      <Wrapper className="">
        <Image
          src="/illustration-intro.png"
          alt="Intro illustration"
          width={720}
          height={534}
        />
        <div className="flex flex-col items-center justify-center gap-6 text-center">
          <h1 className="text-white">
            All your files in one secure location, accessible anywhere.
          </h1>
          <p className="text-white">
            Fylo stores all your most important files in one secure location.
            Access them wherever you need, share and collaborate with friends
            family, and co-workers.
          </p>
          <Button type="button">Get Started</Button>
        </div>
      </Wrapper>
    </section>
  );
};
export default Main;
