import "./StoredProject.css";

type StoredProjectProps = {
  title: string;
  description: string;
};

export default function StoredProject({
  title,
  description,
}: StoredProjectProps) {
  return (
    <article className="stored-project">
      <h2 className="stored-project-title">{title}</h2>
      <p className="stored-project-description">{description}</p>
    </article>
  );
}
