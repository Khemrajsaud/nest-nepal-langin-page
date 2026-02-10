import Brands from '@/components/features/brands/Brands'
import Contact from '@/components/features/contact/Contact'
import Faqs from '@/components/features/faqs/Faqs'
import Hero from '@/components/features/hero/page'
import Services from '@/components/features/services/Services'
import Testimonials from '@/components/features/testimonials/Testimonials'
import Tools from '@/components/features/tools/Tools'
import React from 'react'

const page = () => {
  return (
    <div className=''>
<Hero/>
<Testimonials/>
<Tools/>
<Services/>
<Brands/>


<Faqs/>
<Contact/>

    </div>
  )
}

export default page