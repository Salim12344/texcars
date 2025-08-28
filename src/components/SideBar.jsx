import React from 'react'
import { FaDiscord } from 'react-icons/fa';
import { PiBooksLight } from 'react-icons/pi';

export default function Sidebar() {

    const SidebarLinks = [
        { 
            icon: <FaDiscord />,
            title: 'Home',

        },
        {
            icon: <PiBooksLight />,
            title: 'About',
        }
    ]

  return (
    <div className='fixed z-40 top-0 left-0 h-screen w-16 flex flex-col bg-primary text-white shadow-lg  py-10' >
       <SidebarIcon icon={<FaDiscord />} />

{
    SidebarLinks.map(link => (
        <button key={link.title} className="relative p-4 rounded-md cursor-pointer bg-primary hover:bg-secondary grid place-items-center text-2xl group">
            <span className='absolute -right-full top-1/2 -translate-y-1/2 scale-y-0 group-hover:scale-y-100 transition-all duration-300 bg-primary text-white text-xs py-1 px-3'>{link.title}</span>
<SidebarIcon icon={link.icon} />
        </button>
    ))
}
        
    </div>
  )
}

const SidebarIcon = ({ icon}) => (
    <div className='sidebar-icon'>
        {icon}
    </div>
);