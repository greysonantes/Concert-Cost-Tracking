type FormFieldProps = {
  label: string;
  htmlFor: string;
  helper?: string;
  children: React.ReactNode;
};

/** Fixed label column so inputs align vertically across rows. */
export function FormField({ label, htmlFor, helper, children }: FormFieldProps) {
  return (
    <div className="grid grid-cols-1 gap-1 sm:grid-cols-[10rem_1fr] sm:items-center sm:gap-4">
      <label htmlFor={htmlFor} className="label py-0 sm:justify-end">
        <span className="label-text font-medium text-base-content/80">
          {label}
        </span>
      </label>
      <section className="[&_input]:transition-shadow [&_input]:duration-200 [&_input:focus]:shadow-md [&_textarea]:transition-shadow [&_textarea]:duration-200 [&_textarea:focus]:shadow-md">
        {children}
        {helper ? (
          <p className="mt-1 text-xs opacity-70">{helper}</p>
        ) : null}
      </section>
    </div>
  );
}


