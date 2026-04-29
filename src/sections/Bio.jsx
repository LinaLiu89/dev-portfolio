import { Link, AtSign, GitBranch } from "lucide-react";

const Bio = () => {
  return (
    <section className="bg-white text-center md:text-left rounded-xl p-2 md:p-5 shadow-md">
      <img
        src="/profile-pic.jpg"
        alt="profile picture"
        className="h-32 w-32 rounded-full"
      ></img>

      <h1 className="text-2xl md:text-3xl font-bold mt-3 !text-gray-900">
        Lina Liu
      </h1>
      <p className="text-secondary-foreground ">I'm a Full-Stack Engineer.</p>

      <div className="flex flex-row gap-2 mt-2">
        <a
          href="https://www.linkedin.com/in/lina-liu-948654389"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Link className="text-blue-400 hover:text-blue-500 cursor-pointer" />
        </a>
        <a
          href="mailto: liulina1004a@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <AtSign className="text-pink-400 hover:text-pink-500 cursor-pointer" />
        </a>
        <a
          href="https://github.com/LinaLiu89"
          target="_blank"
          rel="noopener noreferrer"
        >
          <GitBranch className="text-red-400 hover:text-red-500 cursor-pointer" />
        </a>
      </div>
    </section>
  );
};

export default Bio;
