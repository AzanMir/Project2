import projects from "@/data/projects";

export default async function ProjectPage({ params }) {
  const { slug } = await params;

  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return <h1>Project Not Found</h1>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">
        {project.title}
      </h1>

      <p className="mt-4">
        {project.description}
      </p>
    </div>
  );
}