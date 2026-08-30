const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function countNonWhitespace(value) {
  return value.replace(/\s/g, "").length;
}

export function isValidEmail(email) {
  return EMAIL_PATTERN.test(email);
}

export function validateSettingsForm(formData) {
  const errors = {};
  const displayName = formData.displayName ?? "";
  const email = formData.email ?? "";

  if (countNonWhitespace(displayName) < 2) {
    errors.displayName =
      "Display name is required and must contain at least 2 non-whitespace characters.";
  }

  const trimmedEmail = email.trim();
  if (!trimmedEmail) {
    errors.email = "Email is required.";
  } else if (!isValidEmail(trimmedEmail)) {
    errors.email = "Enter a valid email address.";
  }

  return errors;
}

export function getTrimmedSettings(formData) {
  return {
    ...formData,
    displayName: formData.displayName.trim(),
    email: formData.email.trim(),
  };
}
