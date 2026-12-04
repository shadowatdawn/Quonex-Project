import "./StoredProject.css";

type StoredProjectProps = {
  title: string;
  description: string;
  onClick: () => void;
};

export default function StoredProject({
  title,
  description,
  onClick,
}: StoredProjectProps) {
  return (
    <article
      className="stored-project"
      role="button"
      tabIndex={0}
      aria-label={`Edit project ${title}`}
      onClick={onClick}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onClick();
        }
      }}
    >
      <h2 className="stored-project-title">{title}</h2>
      <p className="stored-project-description">{description}</p>
    </article>
  );
}
