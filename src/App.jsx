import { useState } from 'react'
import {
  Ambulance,
  Baby,
  Bone,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  Clock3,
  HeartPulse,
  Hospital,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Microscope,
  Phone,
  Pill,
  ShieldCheck,
  Share2,
  Sparkles,
  Stethoscope,
  Star,
  TestTube2,
  Users,
  X,
} from 'lucide-react'
import './App.css'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Departments', href: '#departments' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

const trustBadges = [
  { icon: Clock3, label: '24/7 Emergency' },
  { icon: Users, label: 'Expert Doctors' },
  { icon: ShieldCheck, label: 'Modern Equipment' },
]

const stats = [
  { value: '10+', label: 'Years Experience' },
  { value: '25k+', label: 'Happy Patients' },
  { value: '20+', label: 'Specialist Doctors' },
  { value: '24/7', label: 'Emergency Care' },
]

const departments = [
  {
    icon: Stethoscope,
    title: 'General Medicine',
    description: 'Complete primary care, diagnosis, and treatment for everyday health needs.',
  },
  {
    icon: Baby,
    title: 'Pediatrics',
    description: 'Gentle child healthcare, vaccinations, growth monitoring, and urgent care.',
  },
  {
    icon: HeartPulse,
    title: 'Gynecology',
    description: 'Women-first care for maternity, wellness, and reproductive health.',
  },
  {
    icon: Bone,
    title: 'Orthopedics',
    description: 'Bone, joint, fracture, spine, and mobility care from experienced specialists.',
  },
  {
    icon: HeartPulse,
    title: 'Cardiology',
    description: 'Heart health checks, ECG support, and preventive cardiac consultation.',
  },
  {
    icon: Sparkles,
    title: 'Dermatology',
    description: 'Skin, hair, allergy, acne, and cosmetic dermatology consultations.',
  },
  {
    icon: Ambulance,
    title: 'Emergency Care',
    description: 'Round-the-clock emergency response with fast triage and critical support.',
  },
  {
    icon: Microscope,
    title: 'Diagnostics',
    description: 'Reliable pathology, imaging, and health packages under one roof.',
  },
]

const doctors = [
  {
    name: 'Dr. Amit Sharma',
    role: 'General Physician',
    specialty: 'General Medicine',
    experience: '12 years experience',
    image:
      'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Dr. Neha Verma',
    role: 'Gynecologist',
    specialty: 'Women and maternity care',
    experience: '10 years experience',
    image:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Dr. Rajesh Singh',
    role: 'Orthopedic Specialist',
    specialty: 'Joint and fracture care',
    experience: '14 years experience',
    image:
      'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Dr. Priya Gupta',
    role: 'Pediatrician',
    specialty: 'Child and newborn care',
    experience: '9 years experience',
    image:
      'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=700&q=80',
  },
]

const testimonials = [
  {
    name: 'Sunita Mehra',
    review: 'The doctors are very caring and the staff is supportive.',
  },
  {
    name: 'Rohit Malhotra',
    review: 'Clean hospital, quick treatment, and affordable service.',
  },
  {
    name: 'Anjali Kapoor',
    review: 'Best local hospital for emergency and family care.',
  },
]

const gallery = [
  {
    title: 'Hospital Building',
    image:
      'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Reception',
    image:
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Doctor Consultation Room',
    image:
      'https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Patient Ward',
    image:
      'https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Diagnostic Lab',
    image:
      'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Pharmacy',
    image:
      'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=900&q=80',
  },
]

const facilities = [
  { icon: Ambulance, label: '24/7 Emergency' },
  { icon: Pill, label: 'In-house Pharmacy' },
  { icon: TestTube2, label: 'Pathology Lab' },
  { icon: Microscope, label: 'Digital X-Ray' },
  { icon: Phone, label: 'Ambulance Service' },
  { icon: CalendarCheck, label: 'Online Appointment' },
  { icon: Hospital, label: 'Clean Patient Rooms' },
  { icon: ShieldCheck, label: 'Cashless Insurance Support' },
]

function SectionHeader({ eyebrow, title, text }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-slate-600">{text}</p>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    event.currentTarget.reset()
  }

  return (
    <div className="min-h-screen bg-white font-sans text-slate-700">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#home" className="flex items-center gap-3" aria-label="Aarogya Hospital home">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-teal-500 text-white shadow-lg shadow-blue-600/20">
              <HeartPulse size={25} aria-hidden="true" />
            </span>
            <span>
              <span className="block text-lg font-extrabold tracking-tight text-slate-950">Aarogya Hospital</span>
              <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-teal-600">Care you trust</span>
            </span>
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="text-sm font-semibold text-slate-700 transition hover:text-blue-700">
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <a href="tel:+919876543210" className="inline-flex h-11 items-center gap-2 rounded-full border border-red-200 px-4 text-sm font-bold text-red-700 transition hover:bg-red-50">
              <Phone size={17} aria-hidden="true" />
              Emergency
            </a>
            <a href="#appointment" className="inline-flex h-11 items-center rounded-full bg-blue-700 px-5 text-sm font-bold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800">
              Book Appointment
            </a>
          </div>

          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-900 lg:hidden"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden">
            <div className="mx-auto grid max-w-7xl gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a href="#appointment" className="mt-2 rounded-full bg-blue-700 px-5 py-3 text-center text-sm font-bold text-white" onClick={() => setMenuOpen(false)}>
                Book Appointment
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        <section id="home" className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-teal-50">
          <div className="mx-auto grid min-h-[calc(100svh-76px)] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:py-20">
            <div className="animate-fade-up">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-bold text-blue-800 shadow-sm">
                <CheckCircle2 size={17} aria-hidden="true" />
                NABH-ready local hospital care
              </div>
              <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                hum toh paise lutenge
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                Aarogya Hospital brings compassionate care, experienced doctors, and modern facilities together for dependable treatment close to home.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#appointment" className="inline-flex items-center justify-center rounded-full bg-blue-700 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-blue-700/20 transition hover:-translate-y-0.5 hover:bg-blue-800">
                  Book Appointment
                  <ChevronRight className="ml-2" size={18} aria-hidden="true" />
                </a>
                <a href="#departments" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-4 text-sm font-bold text-slate-900 transition hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-700">
                  View Departments
                </a>
              </div>
              <div className="mt-9 grid gap-3 sm:grid-cols-3">
                {trustBadges.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-lg shadow-blue-900/5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="text-sm font-bold text-slate-800">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative animate-fade-up lg:delay-150">
              <div className="absolute -left-6 top-8 hidden rounded-2xl bg-white p-4 shadow-xl shadow-blue-900/10 sm:block">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-600">Response time</p>
                <p className="mt-1 text-2xl font-extrabold text-slate-950">Under 10 min</p>
              </div>
              <img
                className="h-[430px] w-full rounded-[2rem] object-cover shadow-2xl shadow-blue-900/15 sm:h-[540px]"
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=85"
                alt="Doctor speaking with a patient in a modern hospital"
              />
              <div className="absolute -bottom-5 right-4 rounded-2xl bg-slate-950 p-5 text-white shadow-2xl sm:right-8">
                <p className="text-sm text-blue-100">Open every day</p>
                <p className="mt-1 text-2xl font-extrabold">24/7 Care</p>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600">About Aarogya</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">Patient-first care with local access and hospital-grade reliability.</h2>
              <p className="mt-5 text-base leading-8 text-slate-600">
                Aarogya Hospital is a modern local hospital built around practical, compassionate care. Our team focuses on clear diagnosis, affordable treatment, and a calm experience for patients and families.
              </p>
              <p className="mt-4 text-base leading-8 text-slate-600">
                From routine consultations to emergency support, our experienced medical team, diagnostics, pharmacy, and patient rooms help families receive complete care in one trusted place.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-900/5 transition hover:-translate-y-1">
                  <p className="text-4xl font-extrabold text-blue-700">{stat.value}</p>
                  <p className="mt-2 font-bold text-slate-800">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="departments" className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeader
              eyebrow="Departments"
              title="Specialist care for everyday and urgent needs"
              text="Aarogya Hospital offers coordinated departments for complete family healthcare, diagnostics, and emergency response."
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {departments.map(({ icon: Icon, title, description }) => (
                <article key={title} className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-lg shadow-slate-900/5 transition hover:-translate-y-1 hover:shadow-xl">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                    <Icon size={23} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-extrabold text-slate-950">{title}</h3>
                  <p className="mt-3 min-h-20 text-sm leading-6 text-slate-600">{description}</p>
                  <a href="#appointment" className="mt-5 inline-flex items-center text-sm font-bold text-teal-700 hover:text-blue-700">
                    Learn More
                    <ChevronRight className="ml-1" size={16} aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="doctors" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeader
              eyebrow="Doctors"
              title="Meet our experienced medical team"
              text="Friendly specialists, clear communication, and practical treatment plans for patients of every age."
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {doctors.map((doctor) => (
                <article key={doctor.name} className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xl shadow-slate-900/5 transition hover:-translate-y-1">
                  <img className="h-64 w-full object-cover" src={doctor.image} alt={`${doctor.name}, ${doctor.role}`} />
                  <div className="p-6">
                    <h3 className="text-lg font-extrabold text-slate-950">{doctor.name}</h3>
                    <p className="mt-1 font-bold text-blue-700">{doctor.role}</p>
                    <p className="mt-4 text-sm text-slate-600">{doctor.experience}</p>
                    <p className="mt-1 text-sm text-slate-600">{doctor.specialty}</p>
                    <a href="#appointment" className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-teal-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-teal-700">
                      Book Appointment
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="testimonials" className="bg-blue-700 px-4 py-20 text-white sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-100">Testimonials</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Warm words from local families</h2>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {testimonials.map((testimonial) => (
                <article key={testimonial.name} className="rounded-2xl bg-white/10 p-6 shadow-xl shadow-blue-950/10 ring-1 ring-white/15 backdrop-blur">
                  <div className="flex gap-1 text-amber-300" aria-label="5 out of 5 rating">
                    {[...Array(5)].map((_, index) => (
                      <Star key={index} size={18} fill="currentColor" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="mt-5 text-lg font-semibold leading-8">"{testimonial.review}"</p>
                  <p className="mt-6 text-sm font-bold text-blue-100">{testimonial.name}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="gallery" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeader
              eyebrow="Gallery"
              title="A clean, calm hospital environment"
              text="Replace these professional placeholders with actual hospital photos whenever your final photography is ready."
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((item) => (
                <figure key={item.title} className="group overflow-hidden rounded-2xl bg-slate-100 shadow-lg shadow-slate-900/5">
                  <img className="h-64 w-full object-cover transition duration-500 group-hover:scale-105" src={item.image} alt={item.title} />
                  <figcaption className="bg-white p-4 font-bold text-slate-900">{item.title}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeader
              eyebrow="Facilities"
              title="Everything a dependable local hospital needs"
              text="Essential services are designed around patient convenience, fast response, and transparent care."
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {facilities.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-lg shadow-slate-900/5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <span className="font-bold text-slate-900">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.85fr]">
            <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xl shadow-slate-900/5">
              <iframe
                title="Aarogya Hospital location map"
                className="h-[420px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=Main%20Road%20India&output=embed"
              />
            </div>
            <div className="rounded-2xl bg-slate-950 p-8 text-white shadow-2xl shadow-slate-900/20">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-300">Location</p>
              <h2 className="mt-3 text-3xl font-bold">Visit Aarogya Hospital</h2>
              <div className="mt-8 grid gap-5">
                <ContactLine icon={MapPin} title="Address" text="Aarogya Hospital, Main Road, [City Name], [State]" />
                <ContactLine icon={Phone} title="Phone" text="+91 98765 43210" />
                <ContactLine icon={Mail} title="Email" text="contact@aarogyahospital.com" />
                <ContactLine icon={Clock3} title="Timing" text="Open 24/7" />
              </div>
            </div>
          </div>
        </section>

        <section id="appointment" className="bg-gradient-to-br from-blue-50 to-teal-50 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1fr] lg:items-start">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600">Appointment</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">Book a consultation with our care team</h2>
              <p className="mt-5 text-base leading-8 text-slate-600">
                Share your details and preferred department. Our front desk team will call you soon to confirm the best available time.
              </p>
            </div>
            <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 shadow-2xl shadow-blue-900/10 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField label="Patient Name" name="name" placeholder="Enter patient name" />
                <FormField label="Phone Number" name="phone" placeholder="+91 98765 43210" type="tel" />
                <label className="grid gap-2 text-sm font-bold text-slate-800">
                  Department
                  <select name="department" required className="h-12 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100">
                    <option value="">Select department</option>
                    {departments.map((department) => (
                      <option key={department.title} value={department.title}>
                        {department.title}
                      </option>
                    ))}
                  </select>
                </label>
                <FormField label="Preferred Date" name="date" type="date" />
              </div>
              <label className="mt-5 grid gap-2 text-sm font-bold text-slate-800">
                Message
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Tell us briefly about your concern"
                  className="resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
              </label>
              <button type="submit" className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-blue-700 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-blue-700/20 transition hover:bg-blue-800">
                Submit Appointment Request
              </button>
              {submitted && (
                <p className="mt-4 rounded-xl bg-teal-50 px-4 py-3 text-sm font-bold text-teal-800" role="status">
                  Thank you! Our team will contact you soon.
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-slate-950 px-4 py-14 text-slate-300 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr]">
          <div>
            <div className="flex items-center gap-3 text-white">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500">
                <HeartPulse size={25} aria-hidden="true" />
              </span>
              <span className="text-lg font-extrabold">Aarogya Hospital</span>
            </div>
            <p className="mt-5 max-w-sm leading-7 text-slate-400">
              Premium local healthcare with experienced doctors, modern diagnostics, emergency care, and a patient-first approach.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="https://facebook.com" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-blue-600">
                <Share2 size={18} aria-hidden="true" />
              </a>
              <a href="https://instagram.com" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-teal-600">
                <MessageCircle size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
          <FooterList title="Quick Links" items={navLinks.map((link) => link.label)} />
          <FooterList title="Departments" items={departments.slice(0, 6).map((department) => department.title)} />
          <div>
            <h3 className="font-extrabold text-white">Contact Info</h3>
            <div className="mt-5 space-y-3 text-sm leading-6 text-slate-400">
              <p>Aarogya Hospital, Main Road, [City Name], [State]</p>
              <p>+91 98765 43210</p>
              <p>contact@aarogyahospital.com</p>
              <p>Open 24/7</p>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-sm text-slate-500">
          Copyright © 2026 Aarogya Hospital. All rights reserved.
        </div>
      </footer>

      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
        <a
          href="tel:+919876543210"
          className="flex min-h-[3.25rem] items-center gap-2 rounded-full bg-red-600 px-4 py-3 text-sm font-extrabold text-white shadow-2xl shadow-red-700/30 transition hover:bg-red-700"
          aria-label="Call Aarogya Hospital emergency"
        >
          <Phone size={18} aria-hidden="true" />
          <span className="hidden sm:inline">Emergency Call</span>
        </a>
        <a
          href="https://wa.me/919876543210"
          className="flex min-h-[3.25rem] items-center gap-2 rounded-full bg-teal-600 px-4 py-3 text-sm font-extrabold text-white shadow-2xl shadow-teal-700/30 transition hover:bg-teal-700"
          aria-label="Chat with Aarogya Hospital on WhatsApp"
        >
          <Phone size={18} aria-hidden="true" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>
    </div>
  )
}

function ContactLine({ icon: Icon, title, text }) {
  return (
    <div className="flex gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-300">
        <Icon size={21} aria-hidden="true" />
      </span>
      <div>
        <p className="font-bold text-white">{title}</p>
        <p className="mt-1 text-sm leading-6 text-slate-300">{text}</p>
      </div>
    </div>
  )
}

function FormField({ label, name, type = 'text', placeholder }) {
  return (
    <label className="grid gap-2 text-sm font-bold text-slate-800">
      {label}
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required
        className="h-12 rounded-xl border border-slate-200 px-4 text-sm font-medium text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
      />
    </label>
  )
}

function FooterList({ title, items }) {
  return (
    <div>
      <h3 className="font-extrabold text-white">{title}</h3>
      <ul className="mt-5 space-y-3 text-sm text-slate-400">
        {items.map((item) => (
          <li key={item}>
            <a href={`#${item.toLowerCase().replaceAll(' ', '-')}`} className="transition hover:text-white">
              {item}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
