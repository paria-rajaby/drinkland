import Header from '../Components/Header/Header'
import { Outlet, ScrollRestoration } from 'react-router'
import Footer from '../Components/Footer/Footer'

export default function MainLayout() {
  return (
    <>
      <div className='absolute w-full z-50 xl:sticky'>
        <Header />
      </div>
      <Outlet />
      <Footer />
      <ScrollRestoration />
    </>
  )
}
