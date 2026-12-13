import { useRef, useState } from "react"
import { validateContact } from "../utils/validation"

const initial = { name: "", email: "", subject: "", message: "" }
const fields = [
  { name: "name", label: "Full Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email Address", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject" },
  { name: "message", label: "Message" }
]

export default function Contact() {
  const [form, setForm] = useState(initial)
  const [touched, setTouched] = useState({})
  const firstField = useRef(null)
  const [success, setSuccess] = useState(false)
  const errors = validateContact(form)
  const valid = Object.keys(errors).length === 0

  function reset() {
    setForm(initial)
    setTouched({})
    firstField.current?.focus()
    setSuccess(false)
  }

  function submit(event) {
    event.preventDefault()
    if (!valid) return
    reset()
    setSuccess(true)
  }

  function markTouched(name) {
    setTouched((current) => ({ ...current, [name]: true }))
  }

  return (
    <section className="container section">
      <div className="heading"><h1>Contact Us</h1><p>Share a question, suggestion or bug report.</p></div>
      <div className="contact">
        <aside className="panel"><h2>About this form</h2><p className="muted">This classroom demo validates your message in the browser.</p></aside>
        <form className="panel" noValidate onSubmit={submit}>
          <h2>Send a Message</h2>
          {success && <p className="success" role="status">Validation passed. No message was sent.</p>}
          {fields.map(({ name, label, type, autoComplete }) => {
            const error = touched[name] && errors[name]
            const describedBy = [name === "message" && "message-count", error && `${name}-error`].filter(Boolean).join(" ")
            const props = {
              id: `contact-${name}`, name, required: true, value: form[name],
              "aria-invalid": Boolean(error), "aria-describedby": describedBy || undefined,
              onBlur: () => markTouched(name),
              onChange: (event) => {
                const { value } = event.target
                setForm((current) => ({ ...current, [name]: value }))
                markTouched(name)
                setSuccess(false)
              }
            }

            return (
              <div className="field" key={name}>
                <label htmlFor={props.id}>{label}</label>
                {name === "subject" ? (
                  <select {...props}>
                    <option value="">Select a subject</option>
                    <option value="question">General Question</option>
                    <option value="feedback">Feedback</option>
                    <option value="recipe">Recipe Suggestion</option>
                    <option value="bug">Report a Bug</option>
                    <option value="other">Other</option>
                  </select>
                ) : name === "message" ? (
                  <><textarea {...props} rows={5} maxLength={500} /><small id="message-count">{form.message.length}/500 characters</small></>
                ) : <input ref={name === "name" ? firstField : undefined} {...props} type={type} autoComplete={autoComplete} />}
                {error && <p className="field-error" id={`${name}-error`}>{error}</p>}
              </div>
            )
          })}
          <div className="actions">
            <button className="button" type="submit" disabled={!valid}>Send Message</button>
            <button className="button secondary" type="button" onClick={reset}>Reset</button>
          </div>
        </form>
      </div>
    </section>
  )
}
