import { useState } from 'react'
import projects from '../data/projects.js'

const emailAddress = 'ojaydev2010@gmail.com'
const whatsappUrl = 'https://wa.me/2347082206013'
const projectFilters = [
  { label: 'All', value: 'all' },
  { label: 'Tools and SaaS', value: 'saas' },
  { label: 'Marketplaces', value: 'market' },
  { label: 'Business sites', value: 'biz' },
]

const services = [
  {
    title: 'Full stack web apps',
    description: 'Complete web products, from the interface and data model to APIs and deployment.',
  },
  {
    title: 'Front end development',
    description: 'Responsive, accessible interfaces that make important tasks easy to complete.',
  },
  {
    title: 'Back end and APIs',
    description: 'Reliable application logic, integrations and APIs for real product workflows.',
  },
  {
    title: 'Dashboards and admin panels',
    description: 'Internal tools that help teams manage users, listings, orders and content.',
  },
  {
    title: 'Landing pages for startups',
    description: 'Clear pages that explain your product and help visitors take the next step.',
  },
  {
    title: 'Fixes and speed-ups',
    description: 'Practical fixes for slow, unreliable or difficult-to-maintain web apps.',
  },
]

const processSteps = [
  {
    title: 'Clarify the goal',
    description: 'Agree on the problem, users and outcome before work begins.',
  },
  {
    title: 'Design the flow',
    description: 'Map the screens and data so the product is easy to understand.',
  },
  {
    title: 'Build to production quality',
    description: 'Develop and test the experience across the full stack.',
  },
  {
    title: 'Launch and improve',
    description: 'Deploy, review real usage and make the next useful improvements.',
  },
]

const toolGroups = [
  { title: 'Front end', tools: ['React', 'Next.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { title: 'Back end', tools: ['Node.js', 'Express', 'REST APIs', 'JWT auth', 'OTP flows'] },
  { title: 'Data', tools: ['MongoDB', 'Mongoose', 'MySQL', 'Schema design'] },
  { title: 'Delivery', tools: ['Vite', 'Vercel', 'Netlify', 'FormSubmit'] },
  { title: 'Workflow', tools: ['Git', 'GitHub', 'Responsive QA', 'Branch workflows'] },
]

const contactLinks = [
  { label: 'Email', value: emailAddress, href: `mailto:${emailAddress}` },
  { label: 'WhatsApp', value: '+234 708 220 6013', href: whatsappUrl },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/onos-eloho-7703a0aa',
    href: 'https://www.linkedin.com/in/onos-eloho-7703a0aa',
  },
  { label: 'GitHub', value: 'github.com/Ojay1963', href: 'https://github.com/Ojay1963' },
]

const projectTypes = [
  'New web product',
  'Website or landing page',
  'Feature development',
  'Fixes or improvements',
  'Other',
]

function projectId(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

function DeferredSection({ render }) {
  return render()
}

function Home() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [openProject, setOpenProject] = useState('ToolboxHub')
  const [renderedProject, setRenderedProject] = useState('ToolboxHub')
  const [formValues, setFormValues] = useState({
    name: '',
    contact: '',
    projectType: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [submissionStatus, setSubmissionStatus] = useState({ message: '', isError: false })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const visibleProjects = projects.filter(
    (project) => activeFilter === 'all' || project.category === activeFilter,
  )
  const projectMessage = [
    formValues.name.trim() && `Hello Onos, I'm ${formValues.name.trim()}.`,
    formValues.contact.trim() && `My contact: ${formValues.contact.trim()}.`,
    formValues.projectType && `Project type: ${formValues.projectType}.`,
    formValues.message.trim(),
  ].filter(Boolean).join('\n') || "Hello Onos, I'd like to discuss a project."
  const emailSubject = `Portfolio enquiry${formValues.projectType ? `: ${formValues.projectType}` : ''}`
  const whatsappHref = `${whatsappUrl}?text=${encodeURIComponent(projectMessage)}`
  const emailHref = `mailto:${emailAddress}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(projectMessage)}`

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const handleFilterChange = (filter) => {
    setActiveFilter(filter)
    const firstProject = projects.find((project) => filter === 'all' || project.category === filter)
    setOpenProject(firstProject?.name ?? '')
    setRenderedProject(firstProject?.name ?? '')
  }

  const handleProjectToggle = (name) => {
    if (openProject === name) {
      setOpenProject('')
      return
    }

    setRenderedProject(name)
    setOpenProject(name)
  }

  const validate = () => {
    const nextErrors = {}
    if (!formValues.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!formValues.contact.trim()) {
      nextErrors.contact = 'Enter an email address or WhatsApp number.'
    } else if (formValues.contact.includes('@')) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.contact.trim())) {
        nextErrors.contact = 'Enter a valid email address.'
      }
    } else if (formValues.contact.replace(/\D/g, '').length < 7) {
      nextErrors.contact = 'Enter a valid WhatsApp number.'
    }
    if (!formValues.projectType) nextErrors.projectType = 'Choose a project type.'
    if (!formValues.message.trim()) nextErrors.message = 'Please add a short project message.'
    return nextErrors
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    setSubmissionStatus({ message: '', isError: false })

    if (Object.keys(nextErrors).length > 0) return

    setIsSubmitting(true)

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${emailAddress}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formValues.name.trim(),
          email: formValues.contact.includes('@') ? formValues.contact.trim() : '',
          contact: formValues.contact.trim(),
          projectType: formValues.projectType,
          message: formValues.message.trim(),
          _subject: emailSubject,
          _captcha: 'false',
          _template: 'table',
        }),
      })

      if (!response.ok) throw new Error('The contact service returned an error.')
      const result = await response.json()
      if (result.success !== 'true' && result.success !== true) {
        throw new Error('The contact service did not confirm delivery.')
      }

      setSubmissionStatus({
        message: "Message sent. I'll reply within a day.",
        isError: false,
      })
      setFormValues({ name: '', contact: '', projectType: '', message: '' })
      setErrors({})
    } catch (error) {
      console.error('Unable to submit the portfolio enquiry:', error)
      setSubmissionStatus({
        message: 'Message could not be sent. Please try again or use one of the contact options below.',
        isError: true,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div id="top">
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="container">
          <div className="hero">
            <div className="hero-copy">
              <p className="availability-line">
                <span className="availability-dot" aria-hidden="true" />
                Taking freelance and contract work from Lagos, worldwide
              </p>
              <h1 className="hero-title" id="hero-title">
                I build web products people actually use.
                <span> From first sketch to live launch.</span>
              </h1>
              <p className="hero-intro">
                I help businesses turn ideas and everyday challenges into useful, dependable web
                products.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">See my work</a>
                <a className="button button-secondary" href="#contact">Talk about your project</a>
              </div>
            </div>

            <figure className="hero-portrait">
              <img
                src="/images/onos-portrait.jpg"
                alt="Onos Jephtha Eloho, full stack developer"
                width="800"
                height="1096"
                fetchPriority="high"
              />
              <figcaption className="portrait-caption">
                <strong>Onos Jephtha Eloho</strong>
                <span>Full stack developer, React, Next.js and Node</span>
              </figcaption>
            </figure>
          </div>

          <div className="hero-facts" aria-label="Experience at a glance">
            <div><strong>7</strong><span>products shipped</span></div>
            <div><strong>7</strong><span>industries</span></div>
            <div><strong>1</strong><span>developer from design to deployment</span></div>
          </div>
        </div>
      </section>

      <section className="section" id="projects" aria-labelledby="projects-title">
        <div className="container">
          <div className="section-heading">
            <p className="section-kicker">Selected work</p>
            <h2 className="section-title" id="projects-title">Products built around real needs</h2>
            <p className="section-intro">Explore a selection of products, marketplaces and business sites.</p>
          </div>

          <div className="project-filters" aria-label="Filter projects">
            {projectFilters.map((filter) => (
              <button
                className="filter-button"
                key={filter.value}
                type="button"
                aria-pressed={activeFilter === filter.value}
                onClick={() => handleFilterChange(filter.value)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="project-list">
            {visibleProjects.map((project) => {
              const isOpen = openProject === project.name
              const shouldRenderDetails = renderedProject === project.name
              const id = projectId(project.name)
              return (
                <article className={`project-entry${isOpen ? ' is-open' : ''}`} key={project.name}>
                  <button
                    className="project-toggle"
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${id}-details`}
                    onClick={() => handleProjectToggle(project.name)}
                  >
                    <span className="project-name">{project.name}</span>
                    <span className="project-sector">{project.sector}</span>
                    <span className="project-toggle-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </button>
                  <div
                    className="project-expansion"
                    id={`${id}-details`}
                    aria-hidden={!isOpen}
                    inert={!isOpen}
                    onTransitionEnd={(event) => {
                      if (
                        event.propertyName === 'grid-template-rows' &&
                        !isOpen &&
                        renderedProject === project.name
                      ) {
                        setRenderedProject('')
                      }
                    }}
                  >
                    <div className="project-details">
                      {shouldRenderDetails && (
                        <>
                          <div className="project-image-wrap">
                            {project.image ? (
                              <img
                                src={project.image.src}
                                alt={project.image.alt}
                                width={project.image.width}
                                height={project.image.height}
                                loading={project.name === projects[0].name ? 'eager' : 'lazy'}
                                decoding="async"
                                fetchPriority={project.name === projects[0].name ? 'high' : 'low'}
                              />
                            ) : (
                              <div className="project-image-placeholder">
                                <span>Success Academy</span>
                                <span>Project screenshot not available</span>
                              </div>
                            )}
                          </div>
                          <div className="project-story">
                            <div>
                              <h3>The problem</h3>
                              <p>{project.problem}</p>
                            </div>
                            <div>
                              <h3>What I built</h3>
                              <p>{project.built}</p>
                            </div>
                            <div>
                              <h3>Why it matters</h3>
                              <p>{project.whyItMatters}</p>
                            </div>
                            <ul className="tag-list" aria-label={`${project.name} technologies`}>
                              {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                            </ul>
                            <div className="project-links">
                              {project.liveUrl && (
                                <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noreferrer">
                                  Visit live site
                                </a>
                              )}
                              {project.codeUrl && (
                                <a className="button button-secondary" href={project.codeUrl} target="_blank" rel="noreferrer">
                                  View code
                                </a>
                              )}
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <DeferredSection
        id="services"
        delay={40}
        render={() => (
          <section className="section" id="services" aria-labelledby="services-title">
            <div className="container">
              <div className="section-heading">
                <p className="section-kicker">Services</p>
                <h2 className="section-title" id="services-title">What I can help you build</h2>
              </div>
              <div className="services-grid">
                {services.map((service) => (
                  <article className="service-item" key={service.title}>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
      />

      <DeferredSection
        id="process"
        delay={90}
        render={() => (
          <section className="section" id="process" aria-labelledby="process-title">
            <div className="container">
              <div className="process-panel">
                <div className="process-heading">
                  <p className="section-kicker">Process</p>
                  <h2 className="section-title" id="process-title">A clear path from idea to launch</h2>
                </div>
                <ol className="process-list">
                  {processSteps.map((step, index) => (
                    <li className="process-step" key={step.title}>
                      <span className="step-number">0{index + 1}</span>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        )}
      />

      <DeferredSection
        id="tools"
        delay={140}
        render={() => (
          <section className="section" id="tools" aria-labelledby="tools-title">
            <div className="container">
              <div className="section-heading">
                <p className="section-kicker">Tools</p>
                <h2 className="section-title" id="tools-title">The tools I work with</h2>
              </div>
              <div className="tools-grid">
                {toolGroups.map((group) => (
                  <div className="tool-group" key={group.title}>
                    <h3>{group.title}</h3>
                    <ul>{group.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      />

      <DeferredSection
        id="about"
        delay={190}
        render={() => (
          <section className="section" id="about" aria-labelledby="about-title">
            <div className="container about-layout">
              <div className="about-heading">
                <p className="section-kicker">About</p>
                <h2 className="section-title" id="about-title">A developer who thinks about the business, not just the code</h2>
              </div>
              <div className="about-content">
                <p>
                  I work across interface design, frontend engineering and backend logic to make
                  products clear, useful and ready for real users.
                </p>
                <p>
                  I have built tools, marketplaces, restaurant products, tax services, vehicle sites
                  and school platforms. I like turning complex requirements into simple workflows.
                </p>
                <ul className="values-list">
                  <li>Clear communication</li>
                  <li>Built for real users</li>
                  <li>Easy to hand over</li>
                </ul>
              </div>
            </div>
          </section>
        )}
      />

      <DeferredSection
        id="contact"
        delay={240}
        render={() => (
          <section className="section contact-section" id="contact" aria-labelledby="contact-title">
            <div className="container">
              <div className="contact-panel">
                <div className="contact-copy">
                  <p className="section-kicker">Contact</p>
                  <h2 className="section-title" id="contact-title">Have a project in mind?</h2>
                  <p>Tell me what you are working on and we can talk through the next step.</p>
                  <address className="contact-links">
                    {contactLinks.map((item) => (
                      <a key={item.label} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noreferrer' : undefined}>
                        <span>{item.label}</span>
                        <strong>{item.value}</strong>
                      </a>
                    ))}
                  </address>
                </div>

                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <h3>Send a project enquiry</h3>
                  <div className="form-field">
                    <label htmlFor="contact-name">Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      value={formValues.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      required
                    />
                    {errors.name && <span className="field-error" id="contact-name-error">{errors.name}</span>}
                  </div>
                  <div className="form-field">
                    <label htmlFor="contact-detail">Email or WhatsApp</label>
                    <input
                      id="contact-detail"
                      name="contact"
                      autoComplete="email"
                      value={formValues.contact}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.contact)}
                      aria-describedby={errors.contact ? 'contact-detail-error' : undefined}
                      required
                    />
                    {errors.contact && <span className="field-error" id="contact-detail-error">{errors.contact}</span>}
                  </div>
                  <div className="form-field">
                    <label htmlFor="project-type">Project type</label>
                    <select
                      id="project-type"
                      name="projectType"
                      value={formValues.projectType}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.projectType)}
                      aria-describedby={errors.projectType ? 'project-type-error' : undefined}
                      required
                    >
                      <option value="">Choose one</option>
                      {projectTypes.map((type) => <option key={type} value={type}>{type}</option>)}
                    </select>
                    {errors.projectType && <span className="field-error" id="project-type-error">{errors.projectType}</span>}
                  </div>
                  <div className="form-field">
                    <label htmlFor="project-message">Message</label>
                    <textarea
                      id="project-message"
                      name="message"
                      rows="4"
                      value={formValues.message}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'project-message-error' : undefined}
                      required
                    />
                    {errors.message && <span className="field-error" id="project-message-error">{errors.message}</span>}
                  </div>
                  <div className="form-actions">
                    <button className="button button-primary" type="submit" disabled={isSubmitting}>
                      {isSubmitting ? 'Sending…' : 'Send message'}
                    </button>
                  </div>
                  {submissionStatus.message && (
                    <p className={submissionStatus.isError ? 'form-status form-status-error' : 'form-status'} role={submissionStatus.isError ? 'alert' : 'status'}>
                      {submissionStatus.message}
                    </p>
                  )}
                  <div className="contact-alternatives" aria-label="Other ways to send your enquiry">
                    <span>Prefer another way?</span>
                    <a href={whatsappHref} target="_blank" rel="noreferrer">Continue on WhatsApp</a>
                    <a href={emailHref}>Open email</a>
                  </div>
                </form>
              </div>
            </div>
          </section>
        )}
      />
    </div>
  )
}

export default Home
