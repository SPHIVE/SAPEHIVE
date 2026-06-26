"use client";

export type Field = {
  label: string;
  type?: string;
  options?: string[];
  autoComplete?: string;
};

export function FormCard({
  title,
  fields,
  cta,
  id
}: {
  title: string;
  fields: Field[];
  cta: string;
  id?: string;
}) {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Connect this form to backend APIs when authentication and database services are added.
  }

  function fieldName(label: string) {
    return label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  }

  return (
    <form className="form-card glass" id={id} onSubmit={handleSubmit}>
      <h3>{title}</h3>
      <div className="form-grid">
        {fields.map((field) => {
          const name = fieldName(field.label);

          return (
          <label key={field.label}>
            <span>{field.label}</span>
            {field.options ? (
              <select name={name} defaultValue="" required>
                <option value="" disabled>
                  Select
                </option>
                {field.options.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            ) : (
              <input
                name={name}
                type={field.type ?? "text"}
                placeholder={field.label}
                autoComplete={field.autoComplete}
                required
              />
            )}
          </label>
          );
        })}
      </div>
      <button className="button button-primary" type="submit">
        {cta}
      </button>
    </form>
  );
}
