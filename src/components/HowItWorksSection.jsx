import circleImg from '../assets/Travel and Tuorism.jpg'

const imgSrc = (img) => (typeof img === 'string' ? img : img?.src || '')

function Step({ num, title, text }) {
  return (
    <div className="card-3d-subtle flex gap-4 rounded-2xl bg-white p-5 dark:bg-slate-900 dark:border dark:border-slate-800">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-sky-700 text-sm font-bold text-white shadow-md">
        {num}
      </span>
      <div className="space-y-1">
        <h4 className="text-xl font-semibold text-slate-900 dark:text-slate-100">{title}</h4>
        <p className="text-base leading-7 text-slate-600 dark:text-slate-300">{text}</p>
      </div>
    </div>
  )
}

export default function HowItWorksSection() {
  const steps = [
    {
      title: 'Dreaming',
      text: 'Dream on the best destination in 2025 that indulge in fantasies that is greatly desired.',
    },
    {
      title: 'Send Enquiry & Receive Itinerary',
      text: 'Jot down and remit your holiday tour details and receive the proposed Sri Lanka tour itinerary.',
    },
    {
      title: 'Get ready to fly',
      text: 'Fly to the dreamt destination Sri Lanka and explore.',
    },
    {
      title: 'Experience and share',
      text: 'Share your great travel experience and the most interesting travel stories with us.',
    },
  ]

  return (
    <section className="container py-20">
      <h2 className="text-center text-3xl md:text-4xl font-serif font-semibold text-slate-900 dark:text-slate-100">
        How Sri Lanka Travel &amp; Tourism Holiday Package Planning Works?
      </h2>
      <div className="perspective-stage mt-10 grid gap-10 md:grid-cols-2 md:items-center">
        <div className="relative mx-auto max-w-xl">
          <img
            src={imgSrc(circleImg)}
            alt="Sri Lanka scenery"
            className="image-3d-frame w-full rounded-3xl object-cover"
          />
        </div>

        <div className="space-y-5">
          {steps.map((s, idx) => (
            <Step key={s.title} num={`0${idx + 1}`} title={s.title} text={s.text} />
          ))}
        </div>
      </div>
    </section>
  )
}
