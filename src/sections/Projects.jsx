import ProjectCard from "../components/ProjectCard";
const projects = [
  {
    name: "Travel Website",
    description:
      "A responsive travel tour website built with React, featuring dynamic data rendering and an interactive mobile navigation menu.",
    url: "https://backroads-app123.netlify.app/",
    imgUrl: "../proj-logos/project-1.png",
  },
  { name: "", description: "", url: "", imgUrl: "" },
  { name: "", description: "", url: "", imgUrl: "" },
];
const Projects = () => {
  return (
    <>
      {" "}
      <h1 className="text-4xl text-left font-bold mb-2">
        Recent Projects
      </h1>{" "}
      <ul className="bg-white text-left rounded-xl p-4 !text-gray-900">
        {" "}
        {projects.map((project, i) => (
          <li key={i}>
            {" "}
            <ProjectCard
              name={project.name}
              description={project.description}
              url={project.url}
              imgUrl={project.imgUrl}
            />{" "}
          </li>
        ))}{" "}
      </ul>{" "}
    </>
  );
};
export default Projects;
