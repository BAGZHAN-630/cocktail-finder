export function validateContact(form) {
  const errors = {}
  if (form.name.trim().length < 2) errors.name = "Name must contain at least 2 characters."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = "Please enter a valid email."
  if (!form.subject) errors.subject = "Please select a subject."
  if (form.message.trim().length < 10) errors.message = "Message must contain at least 10 characters."
  else if (form.message.length > 500) errors.message = "Message cannot exceed 500 characters."
  return errors
}
