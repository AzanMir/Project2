import Link from "next/link";
import projects from "@/data/projects";

export default function Projects() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Projects
      </h1>

      {projects.map((project) => (
        <div key={project.slug} className="mb-4">
          <Link
            href={`/projects/${project.slug}`}
            className="text-blue-500"
          >
            {project.title}
          </Link>
        </div>
      ))}
    </div>
  );
}