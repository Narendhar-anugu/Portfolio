import { skills } from '../data/skills'
import SkillBadge from '../components/SkillBadge'
import { testimonials } from '../data/testimonials'
import TestimonialCarousel from '../components/TestimonialCarousel'

export default function Skills(){
  return (
    <section>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-semibold">Skills</h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">My core technical skills and tools, shown with proficiency estimates.</p>

          <div className="mt-6 space-y-6">
            {skills.map((cat)=> (
              <div key={cat.category}>
                <h4 className="font-semibold">{cat.category}</h4>
                <div className="mt-3 grid md:grid-cols-2 gap-4">
                  {cat.items.map(i=> (
                    <div key={i.name} className="p-3 border rounded bg-gray-50 dark:bg-gray-800">
                      <SkillBadge name={i.name} percent={i.percent} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside>
          <h4 className="font-semibold">What I bring</h4>
          <ul className="mt-3 text-sm list-disc list-inside text-gray-700 dark:text-gray-300">
            <li>10+ years delivering enterprise Power Platform & SharePoint solutions</li>
            <li>Strong governance, ALM, and secure architecture</li>
            <li>Measured improvements: UX, automation time, and support reduction</li>
          </ul>

          <div className="mt-6">
            <h5 className="font-semibold">Testimonials</h5>
            <div className="mt-3">
              <TestimonialCarousel items={testimonials} />
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
