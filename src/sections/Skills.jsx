import Tag from "../components/Tag";

const skills = [
  "HTML & CSS",
  "JavaScript",
  "React.js",
  "MySQL",
  "Python",
  "Git & GitHub",
];

const Skills = () => {
  return (
    <section className="bg-white text-left rounded-xl p-2 md:p-5 shadow-md mt-6">
      <h2 className="text-xl md:text-2xl font-bold mb-3 !text-gray-900">
        Skills
      </h2>
      <ul className="flex flex-wrap leading-10">
        {skills.map((skill, index) => (
          <li key={index} className="mr-4">
            <Tag name={skill} />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Skills;
