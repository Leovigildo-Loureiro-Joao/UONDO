import { useRef, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { bottom, brandMark, brandMarkWhite, top } from '../../assets'
import { Outlet } from 'react-router-dom'



function AuthLayout() {
  const headerRef = useRef<HTMLElement | null>(null)


  return (
    <main className={`min-h-screen bg-uondo-shell text-ink flex flex-row`}>
      <motion.section
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        ref={headerRef} 
        className=" w-full bg-carbon flex justify-center items-center"
      >
        <motion.div className='-top-4 -left-2 absolute'
 
        >
          <img src={top} alt="" className='w-[60%] object-cover opacity-30' />
        </motion.div>
        <div className="" >

            <motion.div
            className='flex justify-center'>
            
              <img
                className="w-48 h-48"
                src={brandMarkWhite}
                alt="UONDO Desk"
              />

            
              <div className='w-[50%] text-white flex flex-col items-center gap-10'>
                <div>
                  <h1 className='text-4xl font-semibold'>UONDO DESK</h1>
                  <p className='text-xs'>Seu portal para apoio atendimento</p>
                </div>
                <div className=' flex flex-wrap w-full justify-end'>
                  <span className='text-6xl'>"</span>
                  <p className='text-xs w-10/12 tracking-[2px]  pl-1 pt-5'>
                      Estamos dispostos ajuda-lo com seus problemas tecnicos de forma rapida e intuitiva
                  </p>
                  <span className='text-6xl -translate-x-4 ml-5'>"</span>
                </div>
              </div>
            </motion.div>
        </div>
      </motion.section>

      <aside className="w-full bg-offwhite flex flex-col items-center justify-center relative">
        <Outlet/>
         <div className='bottom-0 right-0 absolute z-0 flex justify-end overflow-hidden'>
          <img src={bottom} alt="" className='w-[60%] object-cover opacity translate-x-4 translate-y-4' />
        </div>
      </aside>
    </main>
  )
}

export default AuthLayout
