const FormField = ({
  formik,
  name,
  label,
  type = 'text',
  as = 'input',
  options = [],
  rows = 3,
  placeholder,
  disabled = false,
  className = 'mb-3',
  hint,
}) => {
  const error = formik.touched[name] && formik.errors[name];
  const inputId = `field-${name}`;
  const controlClass = `${as === 'select' ? 'form-select' : 'form-control'} ${error ? 'is-invalid' : ''}`;
  const sharedProps = {
    id: inputId,
    name,
    value: formik.values[name] ?? '',
    onChange: formik.handleChange,
    onBlur: formik.handleBlur,
    disabled,
    className: controlClass,
    'aria-invalid': Boolean(error),
  };

  return (
    <div className={className}>
      <label htmlFor={inputId} className="form-label small fw-semibold">
        {label}
      </label>
      {as === 'select' && (
        <select {...sharedProps}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}
      {as === 'textarea' && <textarea {...sharedProps} rows={rows} placeholder={placeholder} />}
      {as === 'input' && <input {...sharedProps} type={type} placeholder={placeholder} />}
      {hint && !error && <div className="form-text">{hint}</div>}
      {error && <div className="invalid-feedback d-block">{error}</div>}
    </div>
  );
};

export default FormField;
